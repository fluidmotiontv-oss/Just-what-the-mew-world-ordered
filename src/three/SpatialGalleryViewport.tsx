import React, { useEffect, useRef, useState, useCallback } from 'react';
import * as THREE from 'three';
import {
  Compass,
  RotateCw,
  Maximize2,
  Minimize2,
  Volume2,
  VolumeX,
  Play,
  Pause,
  Layers,
  Upload,
  BookOpen,
  Shield,
  Zap,
  CheckCircle2,
  Sparkles,
  Eye,
  FileText,
} from 'lucide-react';
import { spatialRoomsConfig } from '../data/ingestedDocumentsData';
import { IngestedDocument, SpatialRoomId } from '../types';
import { ambientAudio } from '../audio/ambientAudio';

interface SpatialGalleryViewportProps {
  documents: IngestedDocument[];
  onSelectDocument: (doc: IngestedDocument) => void;
  onOpenIngestionModal: () => void;
  onOpenReader: () => void;
  onOpenStorefront: () => void;
}

export const SpatialGalleryViewport: React.FC<SpatialGalleryViewportProps> = ({
  documents,
  onSelectDocument,
  onOpenIngestionModal,
  onOpenReader,
  onOpenStorefront,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [currentRoomId, setCurrentRoomId] = useState<SpatialRoomId>('foyer');
  const [isAutoTour, setIsAutoTour] = useState<boolean>(false);
  const [isRawPower, setIsRawPower] = useState<boolean>(true);
  const [isAudioMuted, setIsAudioMuted] = useState<boolean>(() => ambientAudio.getIsMuted());
  const [isFullscreen, setIsFullscreen] = useState<boolean>(false);
  const [hoveredDocTitle, setHoveredDocTitle] = useState<string | null>(null);

  // References to communicate with Three.js loop
  const navigateRoomRef = useRef<((id: SpatialRoomId) => void) | null>(null);
  const rawPowerRef = useRef<boolean>(true);

  useEffect(() => {
    rawPowerRef.current = isRawPower;
  }, [isRawPower]);

  const handleSelectRoom = useCallback((roomId: SpatialRoomId) => {
    ambientAudio.playSound('page');
    setCurrentRoomId(roomId);
    if (navigateRoomRef.current) {
      navigateRoomRef.current(roomId);
    }
  }, []);

  const handleToggleAudio = useCallback(() => {
    const muted = ambientAudio.toggleMute();
    setIsAudioMuted(muted);
  }, []);

  const handleToggleFullscreen = () => {
    if (!containerRef.current) return;
    if (!document.fullscreenElement) {
      containerRef.current.requestFullscreen().catch(() => {});
      setIsFullscreen(true);
    } else {
      document.exitFullscreen().catch(() => {});
      setIsFullscreen(false);
    }
  };

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth || window.innerWidth;
    const height = container.clientHeight || 650;

    // Three.js Core
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x060810);
    scene.fog = new THREE.FogExp2(0x060810, 0.016);

    const camera = new THREE.PerspectiveCamera(55, width / height, 0.1, 140);
    const initialRoom = spatialRoomsConfig[0];
    const targetCamPos = new THREE.Vector3(...initialRoom.cameraPosition);
    const currentCamPos = targetCamPos.clone();
    const targetLookAt = new THREE.Vector3(...initialRoom.cameraLookAt);
    const currentLookAt = targetLookAt.clone();

    camera.position.copy(currentCamPos);
    camera.lookAt(currentLookAt);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      powerPreference: 'high-performance',
      alpha: false,
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.2;
    container.appendChild(renderer.domElement);

    // Raycasting & Interaction
    const raycaster = new THREE.Raycaster();
    const mouseVec = new THREE.Vector2(-999, -999);
    const interactiveObjects: THREE.Object3D[] = [];

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x223355, 1.4);
    scene.add(ambientLight);

    const dirLight = new THREE.DirectionalLight(0xffeacc, 1.8);
    dirLight.position.set(20, 35, 20);
    scene.add(dirLight);

    // Room point lights
    spatialRoomsConfig.forEach(room => {
      const pLight = new THREE.PointLight(new THREE.Color(room.accentColor), 2.5, 30);
      pLight.position.set(room.cameraLookAt[0], 4.2, room.cameraLookAt[2]);
      scene.add(pLight);
    });

    // Master World Floor Grid
    const floorGeo = new THREE.PlaneGeometry(120, 120, 60, 60);
    const floorMat = new THREE.MeshStandardMaterial({
      color: 0x070a14,
      roughness: 0.25,
      metalness: 0.8,
    });
    const floor = new THREE.Mesh(floorGeo, floorMat);
    floor.rotation.x = -Math.PI / 2;
    floor.position.set(0, 0, 0);
    scene.add(floor);

    const gridHelper = new THREE.GridHelper(120, 60, 0x00f0ff, 0x152238);
    gridHelper.position.set(0, 0.02, 0);
    scene.add(gridHelper);

    // ========================================================
    // 1. GRAND ATRIUM (FOYER)
    // ========================================================
    const foyerGroup = new THREE.Group();
    foyerGroup.position.set(0, 0, 0);

    // Elevated Center Dais
    const daisGeo = new THREE.CylinderGeometry(4.0, 4.4, 0.5, 32);
    const daisMat = new THREE.MeshStandardMaterial({ color: 0x0c1322, metalness: 0.9, roughness: 0.2 });
    const dais = new THREE.Mesh(daisGeo, daisMat);
    dais.position.y = 0.25;
    foyerGroup.add(dais);

    // Rotating 3D Master Tome on Dais
    const textureLoader = new THREE.TextureLoader();
    const coverTexture = textureLoader.load('/src/assets/images/ebook_master_cover_1790639564895.jpg');
    coverTexture.colorSpace = THREE.SRGBColorSpace;

    const bookGeo = new THREE.BoxGeometry(1.8, 2.5, 0.35);
    const bookMat = [
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.3 }),
      new THREE.MeshStandardMaterial({ color: 0x0b0e1b, roughness: 0.4 }),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.3 }),
      new THREE.MeshStandardMaterial({ color: 0xd4af37, metalness: 0.85, roughness: 0.3 }),
      new THREE.MeshStandardMaterial({ map: coverTexture, roughness: 0.3 }),
      new THREE.MeshStandardMaterial({ color: 0x0b0e1b, roughness: 0.4 }),
    ];
    const masterBookMesh = new THREE.Mesh(bookGeo, bookMat);
    masterBookMesh.position.set(-1.0, 1.8, 0);
    masterBookMesh.userData = { type: 'tome' };
    interactiveObjects.push(masterBookMesh);
    foyerGroup.add(masterBookMesh);

    // Orbiting WebGL Flyer
    const flyerGeo = new THREE.BoxGeometry(1.5, 2.1, 0.03);
    const flyerMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x0284c7,
      emissiveIntensity: 0.6,
      roughness: 0.2,
      metalness: 0.5,
    });
    const flyerMesh = new THREE.Mesh(flyerGeo, flyerMat);
    flyerMesh.position.set(1.4, 1.8, 0);
    flyerMesh.userData = { type: 'flyer' };
    interactiveObjects.push(flyerMesh);
    foyerGroup.add(flyerMesh);

    // Orbiting Rings
    const ringGeo = new THREE.TorusGeometry(1.3, 0.025, 8, 40);
    const ringMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff, transparent: true, opacity: 0.8 });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2.5;
    flyerMesh.add(orbitRing);

    // Cyber Infinity Flow Lemniscate above Atrium Dais
    const infPoints: THREE.Vector3[] = [];
    const infSegs = 100;
    const infScale = 1.9;
    for (let i = 0; i <= infSegs; i++) {
      const t = (i / infSegs) * Math.PI * 2;
      const d = 1 + Math.sin(t) * Math.sin(t);
      const ix = (infScale * Math.cos(t)) / d;
      const iy = 3.6 + (infScale * Math.sin(t) * Math.cos(t)) / d;
      const iz = Math.sin(t * 2) * 0.45;
      infPoints.push(new THREE.Vector3(ix, iy, iz));
    }
    const infCurve = new THREE.CatmullRomCurve3(infPoints, true);
    const infTubeGeo = new THREE.TubeGeometry(infCurve, 100, 0.038, 8, true);
    const infTubeMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.85,
      roughness: 0.2,
      metalness: 0.8,
    });
    const infTubeMesh = new THREE.Mesh(infTubeGeo, infTubeMat);
    foyerGroup.add(infTubeMesh);

    // Audio-reactive Floor Pulse Shockwave in Foyer
    const foyerShockwaveGeo = new THREE.RingGeometry(2.0, 2.08, 48);
    const foyerShockwaveMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.6,
      side: THREE.DoubleSide,
    });
    const foyerShockwave = new THREE.Mesh(foyerShockwaveGeo, foyerShockwaveMat);
    foyerShockwave.rotation.x = -Math.PI / 2;
    foyerShockwave.position.y = 0.26;
    foyerGroup.add(foyerShockwave);

    scene.add(foyerGroup);

    // ========================================================
    // 2. HALL I: FLOATING INGESTED DOCUMENTS EXHIBITS
    // ========================================================
    const hall1Group = new THREE.Group();
    hall1Group.position.set(0, 0, -28);

    const exhibitMeshes: { mesh: THREE.Mesh; doc: IngestedDocument; basePos: THREE.Vector3 }[] = [];

    // Helper to render high-contrast canvas texture for an ingested document
    const createDocTexture = (doc: IngestedDocument) => {
      const cvs = document.createElement('canvas');
      cvs.width = 1024;
      cvs.height = 768;
      const ctx = cvs.getContext('2d')!;

      // Background gradient
      const bg = ctx.createLinearGradient(0, 0, 1024, 768);
      bg.addColorStop(0, '#0c111e');
      bg.addColorStop(1, '#05070f');
      ctx.fillStyle = bg;
      ctx.fillRect(0, 0, 1024, 768);

      // Frame
      const isClassified = doc.clearance === 'Classified Level-4';
      ctx.strokeStyle = isClassified ? '#f59e0b' : '#8b5cf6';
      ctx.lineWidth = 6;
      ctx.strokeRect(30, 30, 964, 708);

      // Header Tag
      ctx.fillStyle = isClassified ? '#f59e0b' : '#00f0ff';
      ctx.font = '700 22px monospace';
      ctx.fillText(`INGESTED DOSSIER // ${doc.clearance.toUpperCase()}`, 60, 90);

      // Title
      ctx.fillStyle = '#ffffff';
      ctx.font = '700 40px sans-serif';
      ctx.fillText(doc.title.substring(0, 42), 60, 180);

      // Category & Filename
      ctx.fillStyle = '#94a3b8';
      ctx.font = '500 24px monospace';
      ctx.fillText(`Category: ${doc.category}  |  File: ${doc.filename}`, 60, 240);

      // Summary preview text
      ctx.fillStyle = '#e2e8f0';
      ctx.font = '400 26px sans-serif';
      const words = doc.summary.split(' ');
      let line = '';
      let y = 320;
      for (const w of words) {
        if ((line + w).length > 55) {
          ctx.fillText(line, 60, y);
          line = w + ' ';
          y += 40;
        } else {
          line += w + ' ';
        }
      }
      ctx.fillText(line, 60, y);

      // Footer callout
      ctx.fillStyle = '#f59e0b';
      ctx.font = '700 22px monospace';
      ctx.fillText('⚡ CLICK IN 3D TO OPEN COMPLETE INGESTED DOSSIER', 60, 680);

      const tex = new THREE.CanvasTexture(cvs);
      tex.colorSpace = THREE.SRGBColorSpace;
      tex.anisotropy = 8;
      return tex;
    };

    // Build 3D exhibit panels for each ingested document
    documents.forEach((doc, idx) => {
      const panelGroup = new THREE.Group();
      // Distribute in a curved arc in Hall 1
      const count = documents.length;
      const angle = ((idx - (count - 1) / 2) / Math.max(1, count)) * (Math.PI * 0.7);
      const radius = 9.0;
      const x = Math.sin(angle) * radius;
      const z = -Math.cos(angle) * radius + 2.0;

      panelGroup.position.set(x, 2.3, z);
      panelGroup.rotation.y = -angle;

      const panelGeo = new THREE.BoxGeometry(3.6, 2.4, 0.12);
      const texture = createDocTexture(doc);
      const isClassified = doc.clearance === 'Classified Level-4';

      const panelMat = new THREE.MeshStandardMaterial({
        map: texture,
        roughness: 0.25,
        metalness: 0.4,
        emissive: new THREE.Color(isClassified ? 0xf59e0b : 0x8b5cf6),
        emissiveIntensity: 0.18,
      });

      const panelMesh = new THREE.Mesh(panelGeo, panelMat);
      panelMesh.userData = { type: 'document', doc };
      interactiveObjects.push(panelMesh);
      exhibitMeshes.push({ mesh: panelMesh, doc, basePos: panelGroup.position.clone() });
      panelGroup.add(panelMesh);

      // Glowing Wireframe Border
      const borderGeo = new THREE.BoxGeometry(3.72, 2.52, 0.08);
      const borderMat = new THREE.MeshBasicMaterial({
        color: isClassified ? 0xf59e0b : 0x00f0ff,
        wireframe: true,
      });
      const borderMesh = new THREE.Mesh(borderGeo, borderMat);
      panelGroup.add(borderMesh);

      // Pedestal Base
      const pedGeo = new THREE.CylinderGeometry(0.8, 1.0, 0.6, 16);
      const pedMat = new THREE.MeshStandardMaterial({ color: 0x0c1220, roughness: 0.3 });
      const ped = new THREE.Mesh(pedGeo, pedMat);
      ped.position.y = -1.5;
      panelGroup.add(ped);

      hall1Group.add(panelGroup);
    });

    scene.add(hall1Group);

    // ========================================================
    // 3. THE LOTUS NEXUS (432Hz SANCTUARY)
    // ========================================================
    const lotusGroup = new THREE.Group();
    lotusGroup.position.set(-24, 0, -26);

    const poolGeo = new THREE.CylinderGeometry(6.5, 7.0, 0.4, 32);
    const poolMat = new THREE.MeshStandardMaterial({ color: 0x140a1e, metalness: 0.9, roughness: 0.1 });
    const pool = new THREE.Mesh(poolGeo, poolMat);
    pool.position.y = 0.2;
    lotusGroup.add(pool);

    // Lotus Core
    const lotusCoreGeo = new THREE.SphereGeometry(0.8, 24, 24);
    const lotusCoreMat = new THREE.MeshStandardMaterial({
      color: 0xec4899,
      emissive: 0xdb2777,
      emissiveIntensity: 0.8,
    });
    const lotusCore = new THREE.Mesh(lotusCoreGeo, lotusCoreMat);
    lotusCore.position.y = 1.4;
    lotusCore.userData = { type: 'lotus' };
    interactiveObjects.push(lotusCore);
    lotusGroup.add(lotusCore);

    // Petals
    const petalGeo = new THREE.ConeGeometry(0.4, 1.6, 4);
    const petalMat = new THREE.MeshStandardMaterial({
      color: 0xf472b6,
      emissive: 0xec4899,
      emissiveIntensity: 0.5,
    });
    for (let p = 0; p < 8; p++) {
      const pAngle = (p * Math.PI * 2) / 8;
      const petal = new THREE.Mesh(petalGeo, petalMat);
      petal.position.set(Math.cos(pAngle) * 1.5, 1.2, Math.sin(pAngle) * 1.5);
      petal.rotation.z = Math.PI / 3;
      petal.rotation.y = -pAngle;
      petal.userData = { type: 'lotusPetal', noteIndex: p };
      interactiveObjects.push(petal);
      lotusGroup.add(petal);
    }

    scene.add(lotusGroup);

    // ========================================================
    // 4. THE READING SANCTUARY (LOUNGE)
    // ========================================================
    const loungeGroup = new THREE.Group();
    loungeGroup.position.set(24, 0, 0);

    const loungePlatGeo = new THREE.CylinderGeometry(6.0, 6.5, 0.4, 32);
    const loungePlatMat = new THREE.MeshStandardMaterial({ color: 0x061a15, metalness: 0.8, roughness: 0.2 });
    const loungePlat = new THREE.Mesh(loungePlatGeo, loungePlatMat);
    loungePlat.position.y = 0.2;
    loungeGroup.add(loungePlat);

    // Floating Cyber Tablet
    const tabletGeo = new THREE.BoxGeometry(2.2, 0.08, 1.6);
    const tabletMat = new THREE.MeshStandardMaterial({
      color: 0x10b981,
      emissive: 0x059669,
      emissiveIntensity: 0.5,
      metalness: 0.8,
    });
    const tablet = new THREE.Mesh(tabletGeo, tabletMat);
    tablet.position.set(0, 1.6, 0);
    tablet.rotation.x = Math.PI / 8;
    tablet.userData = { type: 'tablet' };
    interactiveObjects.push(tablet);
    loungeGroup.add(tablet);

    scene.add(loungeGroup);

    // ========================================================
    // 5. CLASSIFIED SECRETS VAULT
    // ========================================================
    const vaultGroup = new THREE.Group();
    vaultGroup.position.set(12, 0, 36);

    const vaultPlatGeo = new THREE.CylinderGeometry(5.5, 6.0, 0.5, 32);
    const vaultPlatMat = new THREE.MeshStandardMaterial({ color: 0x1a1205, metalness: 0.95, roughness: 0.1 });
    const vaultPlat = new THREE.Mesh(vaultPlatGeo, vaultPlatMat);
    vaultPlat.position.y = 0.25;
    vaultGroup.add(vaultPlat);

    // Golden Halo Ring
    const goldHaloGeo = new THREE.TorusGeometry(5.6, 0.06, 8, 48);
    const goldHaloMat = new THREE.MeshStandardMaterial({
      color: 0xf59e0b,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.8,
    });
    const goldHalo = new THREE.Mesh(goldHaloGeo, goldHaloMat);
    goldHalo.rotation.x = Math.PI / 2;
    goldHalo.position.y = 0.5;
    vaultGroup.add(goldHalo);

    // Vault Center Monolith
    const monolithGeo = new THREE.BoxGeometry(1.2, 2.2, 1.2);
    const monolithMat = new THREE.MeshStandardMaterial({
      color: 0x0f0b04,
      metalness: 0.9,
      roughness: 0.1,
    });
    const monolith = new THREE.Mesh(monolithGeo, monolithMat);
    monolith.position.y = 1.35;
    monolith.userData = { type: 'vaultMonolith' };
    interactiveObjects.push(monolith);
    vaultGroup.add(monolith);

    scene.add(vaultGroup);

    // Particles Field
    const particleCount = 600;
    const pGeo = new THREE.BufferGeometry();
    const pPos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      pPos[i] = (Math.random() - 0.5) * 80;
      pPos[i + 1] = Math.random() * 8 + 0.5;
      pPos[i + 2] = (Math.random() - 0.5) * 80;
    }
    pGeo.setAttribute('position', new THREE.BufferAttribute(pPos, 3));
    const pMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.08,
      transparent: true,
      opacity: 0.6,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(pGeo, pMat);
    scene.add(particles);

    // ========================================================
    // CAMERA & NAVIGATION LOGIC
    // ========================================================
    const navigateToRoom = (roomId: SpatialRoomId) => {
      const targetRoom = spatialRoomsConfig.find(r => r.id === roomId) || spatialRoomsConfig[0];
      targetCamPos.set(...targetRoom.cameraPosition);
      targetLookAt.set(...targetRoom.cameraLookAt);
    };

    navigateRoomRef.current = navigateToRoom;

    // Pointer Events & Raycasting
    let isDragging = false;
    let prevPointer = { x: 0, y: 0 };
    let mouseOffset = { x: 0, y: 0 };

    const onPointerDown = (e: MouseEvent) => {
      isDragging = true;
      prevPointer = { x: e.clientX, y: e.clientY };

      const rect = container.getBoundingClientRect();
      mouseVec.x = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      mouseVec.y = -((e.clientY - rect.top) / rect.height) * 2 + 1;

      raycaster.setFromCamera(mouseVec, camera);
      const intersects = raycaster.intersectObjects(interactiveObjects, true);

      if (intersects.length > 0) {
        let obj: THREE.Object3D | null = intersects[0].object;
        while (obj && !obj.userData?.type && obj.parent) {
          obj = obj.parent;
        }

        if (obj && obj.userData) {
          const type = obj.userData.type;
          if (type === 'document') {
            ambientAudio.playSound('page');
            onSelectDocument(obj.userData.doc as IngestedDocument);
          } else if (type === 'tome') {
            ambientAudio.playSound('page');
            onOpenReader();
          } else if (type === 'flyer') {
            ambientAudio.playSound('click');
            navigateToRoom('foyer');
          } else if (type === 'lotus' || type === 'lotusPetal') {
            ambientAudio.playSound('chime');
          } else if (type === 'tablet') {
            ambientAudio.playSound('page');
            onOpenReader();
          } else if (type === 'vaultMonolith') {
            ambientAudio.playSound('seal');
            onOpenStorefront();
          }
        }
      }
    };

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const normX = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const normY = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      mouseVec.set(normX, normY);

      if (isDragging) {
        const dx = e.clientX - prevPointer.x;
        const dy = e.clientY - prevPointer.y;
        prevPointer = { x: e.clientX, y: e.clientY };

        mouseOffset.x += dx * 0.005;
        mouseOffset.y += dy * 0.005;
        mouseOffset.y = Math.max(-0.4, Math.min(0.4, mouseOffset.y));
      }

      // Check hover
      raycaster.setFromCamera(mouseVec, camera);
      const hits = raycaster.intersectObjects(interactiveObjects, true);
      if (hits.length > 0) {
        let obj: THREE.Object3D | null = hits[0].object;
        while (obj && !obj.userData?.type && obj.parent) {
          obj = obj.parent;
        }
        if (obj?.userData?.doc) {
          container.style.cursor = 'pointer';
          setHoveredDocTitle(obj.userData.doc.title);
          return;
        } else if (obj?.userData?.type) {
          container.style.cursor = 'pointer';
          setHoveredDocTitle(obj.userData.type.toUpperCase());
          return;
        }
      }
      container.style.cursor = 'default';
      setHoveredDocTitle(null);
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('mousedown', onPointerDown);
    window.addEventListener('mousemove', onPointerMove);
    window.addEventListener('mouseup', onPointerUp);

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Smooth camera interpolation
      currentCamPos.lerp(targetCamPos, 0.05);
      currentLookAt.lerp(targetLookAt, 0.05);

      camera.position.set(
        currentCamPos.x + mouseOffset.x * 2.0,
        currentCamPos.y + mouseOffset.y * 1.5,
        currentCamPos.z
      );
      camera.lookAt(
        currentLookAt.x + mouseOffset.x,
        currentLookAt.y + mouseOffset.y,
        currentLookAt.z
      );

      // Audio Reactivity Data from AnalyserNode
      const audioData = ambientAudio.getAudioReactivityData();
      const rawPowerBoost = rawPowerRef.current ? 1.8 : 1.0;
      const audioScale = 1.0 + audioData.level * 0.35 * rawPowerBoost;
      const bassEnergy = audioData.bass * rawPowerBoost;

      // Animate Master Tome & Flyer in Atrium with Audio Reactivity
      masterBookMesh.rotation.y = elapsed * (0.35 * rawPowerBoost);
      masterBookMesh.position.y = 1.8 + Math.sin(elapsed * 1.2) * 0.08;
      masterBookMesh.scale.set(audioScale, audioScale, audioScale);

      flyerMesh.rotation.y = -elapsed * (0.45 * rawPowerBoost);
      flyerMesh.position.y = 1.8 + Math.cos(elapsed * 1.4) * 0.08;
      flyerMesh.scale.set(audioScale, audioScale, audioScale);

      // Animate Cyber Infinity Lemniscate in Atrium
      infTubeMesh.rotation.z = elapsed * (0.4 * rawPowerBoost);
      infTubeMesh.rotation.y = Math.sin(elapsed * 0.6) * 0.3;
      infTubeMesh.scale.set(
        1.0 + Math.sin(elapsed * 2.0) * 0.04 + bassEnergy * 0.1,
        1.0 + Math.sin(elapsed * 2.0) * 0.04 + bassEnergy * 0.1,
        1.0
      );

      // Animate Foyer Floor Audio Shockwave
      const swScale = (elapsed * (1.2 + bassEnergy * 1.5)) % 3.0 + 1.0;
      foyerShockwave.scale.set(swScale, swScale, 1);
      (foyerShockwave.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.7 * (1.0 - (swScale - 1.0) / 3.0));

      // Floating Exhibit Panels gentle bob and audio breathing
      exhibitMeshes.forEach((item, idx) => {
        const bob = Math.sin(elapsed * 1.5 + idx * 0.8) * 0.08;
        item.mesh.position.y = item.basePos.y + bob;
        const panelScale = 1.0 + audioData.level * (rawPowerRef.current ? 0.08 : 0.03);
        item.mesh.scale.set(panelScale, panelScale, panelScale);
      });

      // Lotus pulsing
      lotusCore.rotation.y = elapsed * (0.3 * rawPowerBoost);
      tablet.position.y = 1.6 + Math.sin(elapsed * 1.6) * 0.05;

      particles.rotation.y = elapsed * (0.02 * rawPowerBoost);

      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || window.innerWidth;
      const newHeight = container.clientHeight || 650;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      container.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('mouseup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [documents, onSelectDocument, onOpenReader, onOpenStorefront, handleSelectRoom]);

  // Guided Auto-Tour mode
  useEffect(() => {
    if (!isAutoTour) return;
    const roomSequence: SpatialRoomId[] = ['foyer', 'hall1', 'lotus', 'lounge', 'vault'];
    let idx = roomSequence.indexOf(currentRoomId);

    const interval = setInterval(() => {
      idx = (idx + 1) % roomSequence.length;
      handleSelectRoom(roomSequence[idx]);
    }, 8500);

    return () => clearInterval(interval);
  }, [isAutoTour, currentRoomId, handleSelectRoom]);

  return (
    <div
      ref={containerRef}
      className={`relative w-full overflow-hidden rounded-2xl border border-cyan-500/30 bg-[#060810] shadow-[0_0_60px_rgba(6,182,212,0.15)] ${
        isFullscreen ? 'fixed inset-0 z-50 h-screen rounded-none' : 'h-[580px] sm:h-[680px]'
      }`}
    >
      {/* Top Floating Controls Bar */}
      <div className="absolute top-4 left-4 right-4 z-20 flex flex-wrap items-center justify-between gap-3 pointer-events-none">
        {/* Active Chamber Badge */}
        <div className="flex items-center gap-2.5 px-3.5 py-1.5 rounded-xl bg-neutral-950/85 backdrop-blur-md border border-neutral-800 text-xs font-mono text-neutral-200 pointer-events-auto shadow-lg">
          <span className="w-2 h-2 rounded-full bg-cyan-400 animate-pulse" />
          <span className="text-neutral-400 uppercase">Chamber:</span>
          <span className="font-bold text-white">
            {spatialRoomsConfig.find(r => r.id === currentRoomId)?.name}
          </span>
        </div>

        {/* Hovered Target Notice */}
        {hoveredDocTitle && (
          <div className="hidden md:flex items-center gap-2 px-3 py-1 rounded-full bg-cyan-950/80 border border-cyan-500/50 text-[11px] font-mono text-cyan-300 pointer-events-none animate-fade-in shadow-md">
            <Eye className="w-3.5 h-3.5" />
            <span>Target: {hoveredDocTitle}</span>
          </div>
        )}

        {/* Action Controls */}
        <div className="flex items-center gap-2 pointer-events-auto">
          {/* Document Ingestion Button */}
          <button
            onClick={onOpenIngestionModal}
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-500 hover:bg-cyan-400 text-neutral-950 font-bold text-xs font-mono transition-transform hover:scale-105 shadow-md shadow-cyan-500/20"
          >
            <Upload className="w-3.5 h-3.5" />
            <span>Ingest Document</span>
          </button>

          {/* Raw Power Overdrive Toggle */}
          <button
            onClick={() => {
              ambientAudio.playSound('seal');
              setIsRawPower(!isRawPower);
            }}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono font-bold transition-all shadow-sm ${
              isRawPower
                ? 'bg-gradient-to-r from-amber-500 to-yellow-400 border-amber-400 text-neutral-950 shadow-amber-500/20'
                : 'bg-neutral-900/80 border-neutral-800 text-neutral-400 hover:text-white'
            }`}
          >
            <Zap className="w-3.5 h-3.5 fill-current" />
            <span className="hidden md:inline">{isRawPower ? 'Raw Power: ON' : 'Raw Power: OFF'}</span>
          </button>

          {/* Auto-Tour Toggle */}
          <button
            onClick={() => setIsAutoTour(!isAutoTour)}
            className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl border text-xs font-mono transition-all ${
              isAutoTour
                ? 'bg-cyan-500/20 border-cyan-400 text-cyan-300'
                : 'bg-neutral-900/80 border-neutral-800 text-neutral-300 hover:text-white'
            }`}
          >
            <Compass className={`w-3.5 h-3.5 ${isAutoTour ? 'animate-spin' : ''}`} />
            <span className="hidden sm:inline">{isAutoTour ? 'Pause Tour' : 'Auto Tour'}</span>
          </button>

          {/* Audio */}
          <button
            onClick={handleToggleAudio}
            className="p-2 rounded-xl bg-neutral-900/80 border border-neutral-800 text-neutral-300 hover:text-white transition-colors"
          >
            {isAudioMuted ? <VolumeX className="w-4 h-4" /> : <Volume2 className="w-4 h-4 text-cyan-400" />}
          </button>

          {/* Fullscreen */}
          <button
            onClick={handleToggleFullscreen}
            className="p-2 rounded-xl bg-neutral-900/80 border border-neutral-800 text-neutral-300 hover:text-white transition-colors"
          >
            {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
          </button>
        </div>
      </div>

      {/* Bottom Floating Navigation Dock */}
      <div className="absolute bottom-4 left-1/2 -translate-x-1/2 z-20 flex items-center gap-1.5 sm:gap-2 p-1.5 rounded-2xl bg-neutral-950/85 backdrop-blur-xl border border-neutral-800 shadow-2xl max-w-[95vw] overflow-x-auto scrollbar-none">
        {spatialRoomsConfig.map(room => {
          const isActive = currentRoomId === room.id;
          return (
            <button
              key={room.id}
              onClick={() => handleSelectRoom(room.id)}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-mono transition-all whitespace-nowrap ${
                isActive
                  ? 'bg-neutral-100 text-neutral-950 font-bold shadow-md'
                  : 'bg-neutral-900/70 text-neutral-400 hover:text-neutral-200 hover:bg-neutral-800'
              }`}
            >
              <span>{room.name}</span>
            </button>
          );
        })}
      </div>

      {/* Interactive Drag Hint */}
      <div className="absolute bottom-16 left-6 hidden lg:flex items-center gap-2 px-3 py-1 rounded-full bg-neutral-950/60 backdrop-blur-sm border border-neutral-800/80 text-[10px] font-mono text-neutral-500 pointer-events-none">
        <RotateCw className="w-3 h-3 text-cyan-400 animate-spin" />
        <span>Click 3D exhibits or drag to look around</span>
      </div>
    </div>
  );
};
