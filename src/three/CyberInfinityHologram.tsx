import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import {
  Zap,
  Activity,
  Radio,
  Sliders,
  Sparkles,
  Layers,
  RotateCw,
  Eye,
  Maximize2,
  Volume2,
} from 'lucide-react';
import { ambientAudio } from '../audio/ambientAudio';

export type HologramMode = 'infinity' | 'audioMatrix' | 'codexHolo' | 'chronoCore';

interface CyberInfinityHologramProps {
  onOpenStorefront?: () => void;
  onOpenFlyerDemo?: () => void;
}

export const CyberInfinityHologram: React.FC<CyberInfinityHologramProps> = ({
  onOpenStorefront,
  onOpenFlyerDemo,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [hologramMode, setHologramMode] = useState<HologramMode>('infinity');
  const [isRawPowerActive, setIsRawPowerActive] = useState<boolean>(true);
  const [audioLevelDisplay, setAudioLevelDisplay] = useState<number>(0.2);
  const [frequencyBars, setFrequencyBars] = useState<number[]>([12, 28, 45, 60, 38, 22, 50, 75, 40, 20]);

  const modeRef = useRef<HologramMode>('infinity');
  const rawPowerRef = useRef<boolean>(true);

  useEffect(() => {
    modeRef.current = hologramMode;
  }, [hologramMode]);

  useEffect(() => {
    rawPowerRef.current = isRawPowerActive;
  }, [isRawPowerActive]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth || 540;
    const height = container.clientHeight || 540;

    // Scene & Camera
    const scene = new THREE.Scene();
    scene.fog = new THREE.FogExp2(0x060812, 0.02);

    const camera = new THREE.PerspectiveCamera(50, width / height, 0.1, 100);
    camera.position.set(0, 1.2, 5.5);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0x102235, 1.6);
    scene.add(ambientLight);

    const cyanSpot = new THREE.PointLight(0x00f0ff, 3.2, 14);
    cyanSpot.position.set(-2, 3, 2);
    scene.add(cyanSpot);

    const goldSpot = new THREE.PointLight(0xf59e0b, 3.0, 14);
    goldSpot.position.set(2, 3, 2);
    scene.add(goldSpot);

    const floorLight = new THREE.PointLight(0x8b5cf6, 2.0, 10);
    floorLight.position.set(0, -1.5, 0);
    scene.add(floorLight);

    // Master Holographic Assembly Group
    const holoMasterGroup = new THREE.Group();
    scene.add(holoMasterGroup);

    // ==========================================
    // A. HOLOGRAPHIC EMITTER PEDESTAL
    // ==========================================
    const pedestalGeo = new THREE.CylinderGeometry(1.6, 2.0, 0.45, 32);
    const pedestalMat = new THREE.MeshStandardMaterial({
      color: 0x090e1a,
      metalness: 0.9,
      roughness: 0.2,
    });
    const pedestal = new THREE.Mesh(pedestalGeo, pedestalMat);
    pedestal.position.y = -1.8;
    scene.add(pedestal);

    // Glowing Emitter Ring on Pedestal
    const emitRingGeo = new THREE.TorusGeometry(1.55, 0.04, 8, 48);
    const emitRingMat = new THREE.MeshBasicMaterial({ color: 0x00f0ff });
    const emitRing = new THREE.Mesh(emitRingGeo, emitRingMat);
    emitRing.rotation.x = Math.PI / 2;
    emitRing.position.y = -1.56;
    scene.add(emitRing);

    // Vertical Hologram Laser Beacon Cone
    const laserConeGeo = new THREE.ConeGeometry(2.1, 4.2, 32, 1, true);
    const laserConeMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.08,
      side: THREE.DoubleSide,
      blending: THREE.AdditiveBlending,
    });
    const laserCone = new THREE.Mesh(laserConeGeo, laserConeMat);
    laserCone.position.y = 0.3;
    scene.add(laserCone);

    // ==========================================
    // B. MODE 1: CYBER INFINITY FLOW GRAPHIC
    // ==========================================
    const infinityGroup = new THREE.Group();
    holoMasterGroup.add(infinityGroup);

    // Parametric Infinity Curve (Lemniscate of Bernoulli in 3D space)
    const curvePoints: THREE.Vector3[] = [];
    const segments = 160;
    const a = 2.0; // scale factor
    for (let i = 0; i <= segments; i++) {
      const t = (i / segments) * Math.PI * 2;
      const denom = 1 + Math.sin(t) * Math.sin(t);
      const x = (a * Math.cos(t)) / denom;
      const y = (a * Math.sin(t) * Math.cos(t)) / denom;
      const z = Math.sin(t * 2) * 0.45; // 3D elevation twist
      curvePoints.push(new THREE.Vector3(x, y, z));
    }

    const infinityCurve = new THREE.CatmullRomCurve3(curvePoints, true);

    // Glowing Tube Mesh along Infinity Curve
    const tubeGeo = new THREE.TubeGeometry(infinityCurve, 140, 0.045, 12, true);
    const tubeMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00e5ff,
      emissiveIntensity: 0.9,
      roughness: 0.1,
      metalness: 0.8,
    });
    const infinityTube = new THREE.Mesh(tubeGeo, tubeMat);
    infinityGroup.add(infinityTube);

    // Secondary Wireframe Tube for Cybernetic Hologram look
    const wireTubeGeo = new THREE.TubeGeometry(infinityCurve, 140, 0.08, 6, true);
    const wireTubeMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      wireframe: true,
      transparent: true,
      opacity: 0.45,
    });
    const infinityWireTube = new THREE.Mesh(wireTubeGeo, wireTubeMat);
    infinityGroup.add(infinityWireTube);

    // Flowing Infinity Particle Stream (320 Cyber Energy Sparks)
    const sparkCount = 320;
    const sparkGeo = new THREE.BufferGeometry();
    const sparkPos = new Float32Array(sparkCount * 3);
    const sparkColors = new Float32Array(sparkCount * 3);
    const sparkOffsets = new Float32Array(sparkCount);

    const cCyan = new THREE.Color(0x00f0ff);
    const cAmber = new THREE.Color(0xf59e0b);
    const cViolet = new THREE.Color(0xa855f7);

    for (let i = 0; i < sparkCount; i++) {
      sparkOffsets[i] = Math.random();
      const pt = infinityCurve.getPoint(sparkOffsets[i]);
      sparkPos[i * 3] = pt.x + (Math.random() - 0.5) * 0.1;
      sparkPos[i * 3 + 1] = pt.y + (Math.random() - 0.5) * 0.1;
      sparkPos[i * 3 + 2] = pt.z + (Math.random() - 0.5) * 0.1;

      const pick = Math.random();
      const col = pick < 0.5 ? cCyan : pick < 0.8 ? cAmber : cViolet;
      sparkColors[i * 3] = col.r;
      sparkColors[i * 3 + 1] = col.g;
      sparkColors[i * 3 + 2] = col.b;
    }

    sparkGeo.setAttribute('position', new THREE.BufferAttribute(sparkPos, 3));
    sparkGeo.setAttribute('color', new THREE.BufferAttribute(sparkColors, 3));

    const sparkMat = new THREE.PointsMaterial({
      size: 0.065,
      vertexColors: true,
      transparent: true,
      opacity: 0.9,
      blending: THREE.AdditiveBlending,
    });
    const sparkParticles = new THREE.Points(sparkGeo, sparkMat);
    infinityGroup.add(sparkParticles);

    // Central Floating Hologram Disc Image
    const textureLoader = new THREE.TextureLoader();
    const holoDiscTexture = textureLoader.load(
      '/src/assets/images/cyber_infinity_flow_hologram_1790643301706.jpg'
    );
    holoDiscTexture.colorSpace = THREE.SRGBColorSpace;

    const discGeo = new THREE.CircleGeometry(0.85, 32);
    const discMat = new THREE.MeshStandardMaterial({
      map: holoDiscTexture,
      transparent: true,
      opacity: 0.85,
      side: THREE.DoubleSide,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.4,
    });
    const holoDiscMesh = new THREE.Mesh(discGeo, discMat);
    holoDiscMesh.position.set(0, 0, 0);
    infinityGroup.add(holoDiscMesh);

    // ==========================================
    // C. MODE 2: AUDIO-REACTIVE 3D MATRIX IMAGE
    // ==========================================
    const audioMatrixGroup = new THREE.Group();
    holoMasterGroup.add(audioMatrixGroup);

    const matrixTexture = textureLoader.load(
      '/src/assets/images/raw_power_audio_matrix_1790643322387.jpg'
    );
    matrixTexture.colorSpace = THREE.SRGBColorSpace;

    // Plane with vertex grid for audio displacement
    const matrixPlaneGeo = new THREE.PlaneGeometry(3.2, 1.8, 32, 18);
    const matrixBasePos = new Float32Array(matrixPlaneGeo.attributes.position.array);

    const matrixPlaneMat = new THREE.MeshStandardMaterial({
      map: matrixTexture,
      side: THREE.DoubleSide,
      roughness: 0.2,
      metalness: 0.6,
      emissive: 0x0284c7,
      emissiveIntensity: 0.5,
    });
    const matrixPlaneMesh = new THREE.Mesh(matrixPlaneGeo, matrixPlaneMat);
    audioMatrixGroup.add(matrixPlaneMesh);

    // Floating 3D Soundwave Ribs
    const ribCount = 24;
    const ribsGroup = new THREE.Group();
    const ribGeo = new THREE.BoxGeometry(0.04, 1.2, 0.04);
    const ribMat = new THREE.MeshStandardMaterial({
      color: 0x00f0ff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.8,
    });
    const ribMeshes: THREE.Mesh[] = [];

    for (let r = 0; r < ribCount; r++) {
      const rib = new THREE.Mesh(ribGeo, ribMat);
      rib.position.set(-1.8 + (r / ribCount) * 3.6, -1.0, 0.2);
      ribMeshes.push(rib);
      ribsGroup.add(rib);
    }
    audioMatrixGroup.add(ribsGroup);

    // ==========================================
    // D. MODE 3: HOLOGRAPHIC TOME & RUNES
    // ==========================================
    const codexHoloGroup = new THREE.Group();
    holoMasterGroup.add(codexHoloGroup);

    const bookTexture = textureLoader.load(
      '/src/assets/images/ebook_master_cover_1790639564895.jpg'
    );
    bookTexture.colorSpace = THREE.SRGBColorSpace;

    const holoBookGeo = new THREE.BoxGeometry(1.6, 2.3, 0.15);
    const holoBookMat = new THREE.MeshStandardMaterial({
      map: bookTexture,
      roughness: 0.2,
      metalness: 0.5,
      transparent: true,
      opacity: 0.88,
      emissive: 0xf59e0b,
      emissiveIntensity: 0.35,
    });
    const holoBook = new THREE.Mesh(holoBookGeo, holoBookMat);
    codexHoloGroup.add(holoBook);

    // Holographic Scan Rings around Tome
    const scanRingCount = 3;
    const scanRings: THREE.Mesh[] = [];
    for (let s = 0; s < scanRingCount; s++) {
      const sGeo = new THREE.TorusGeometry(1.3 + s * 0.3, 0.02, 8, 36);
      const sMat = new THREE.MeshBasicMaterial({
        color: s % 2 === 0 ? 0x00f0ff : 0xf59e0b,
        transparent: true,
        opacity: 0.7,
      });
      const ring = new THREE.Mesh(sGeo, sMat);
      ring.rotation.x = Math.PI / 2.3 + s * 0.2;
      scanRings.push(ring);
      codexHoloGroup.add(ring);
    }

    // ==========================================
    // E. MODE 4: 54m CHRONOMETER CORE
    // ==========================================
    const chronoCoreGroup = new THREE.Group();
    holoMasterGroup.add(chronoCoreGroup);

    const gyroCount = 4;
    const gyroRings: THREE.Mesh[] = [];
    for (let g = 0; g < gyroCount; g++) {
      const gGeo = new THREE.TorusGeometry(1.0 + g * 0.35, 0.035, 8, 48);
      const gMat = new THREE.MeshStandardMaterial({
        color: g % 2 === 0 ? 0x00f0ff : 0xf59e0b,
        emissive: g % 2 === 0 ? 0x00e5ff : 0xd97706,
        emissiveIntensity: 0.8,
        metalness: 0.9,
      });
      const gMesh = new THREE.Mesh(gGeo, gMat);
      gyroRings.push(gMesh);
      chronoCoreGroup.add(gMesh);
    }

    // Core Crystal inside Chrono Core
    const crystalGeo = new THREE.OctahedronGeometry(0.5, 0);
    const crystalMat = new THREE.MeshStandardMaterial({
      color: 0xffffff,
      emissive: 0x00f0ff,
      emissiveIntensity: 0.9,
      roughness: 0.1,
      metalness: 0.9,
    });
    const crystal = new THREE.Mesh(crystalGeo, crystalMat);
    chronoCoreGroup.add(crystal);

    // Concentric Audio Shockwave Rings on the floor
    const shockwaveCount = 3;
    const shockwaves: { mesh: THREE.Mesh; scale: number }[] = [];
    for (let w = 0; w < shockwaveCount; w++) {
      const swGeo = new THREE.RingGeometry(1.6, 1.66, 32);
      const swMat = new THREE.MeshBasicMaterial({
        color: 0x00f0ff,
        transparent: true,
        opacity: 0.4,
        side: THREE.DoubleSide,
      });
      const swMesh = new THREE.Mesh(swGeo, swMat);
      swMesh.rotation.x = -Math.PI / 2;
      swMesh.position.y = -1.54;
      shockwaves.push({ mesh: swMesh, scale: 1.0 + w * 0.3 });
      scene.add(swMesh);
    }

    // Interactive Drag Orbit Variables
    let isDragging = false;
    let prevMouse = { x: 0, y: 0 };
    let targetRotY = 0;
    let targetRotX = 0;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMouse = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMouse.x;
      const dy = e.clientY - prevMouse.y;
      prevMouse = { x: e.clientX, y: e.clientY };

      targetRotY += dx * 0.012;
      targetRotX += dy * 0.012;
      targetRotX = Math.max(-0.5, Math.min(0.5, targetRotX));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Master Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const delta = clock.getDelta();
      const elapsed = clock.getElapsedTime();

      // Read Real-Time Audio Reactivity Data from AnalyserNode
      const audioData = ambientAudio.getAudioReactivityData();
      const audioScale = 1.0 + audioData.level * (rawPowerRef.current ? 0.8 : 0.4);
      const bassEnergy = audioData.bass * (rawPowerRef.current ? 1.4 : 0.8);

      // Smooth Orbit Drag Rotation
      if (!isDragging) {
        const autoY = Math.sin(elapsed * 0.4) * 0.25;
        holoMasterGroup.rotation.y += (autoY - holoMasterGroup.rotation.y) * 0.04;
        holoMasterGroup.rotation.x += (-0.05 - holoMasterGroup.rotation.x) * 0.04;
      } else {
        holoMasterGroup.rotation.y += (targetRotY - holoMasterGroup.rotation.y) * 0.12;
        holoMasterGroup.rotation.x += (targetRotX - holoMasterGroup.rotation.x) * 0.12;
      }

      // Floating Bobbing
      holoMasterGroup.position.y = Math.sin(elapsed * 1.6) * 0.08;

      // Mode Switch Visibility
      const currentMode = modeRef.current;
      infinityGroup.visible = currentMode === 'infinity';
      audioMatrixGroup.visible = currentMode === 'audioMatrix';
      codexHoloGroup.visible = currentMode === 'codexHolo';
      chronoCoreGroup.visible = currentMode === 'chronoCore';

      // 1. Animate Infinity Flow Sparks & Tubes
      if (infinityGroup.visible) {
        const speed = (rawPowerRef.current ? 0.35 : 0.2) + bassEnergy * 0.2;
        const posAttr = sparkGeo.attributes.position;
        const arr = posAttr.array as Float32Array;

        for (let i = 0; i < sparkCount; i++) {
          sparkOffsets[i] = (sparkOffsets[i] + delta * speed) % 1.0;
          const pt = infinityCurve.getPoint(sparkOffsets[i]);
          arr[i * 3] = pt.x;
          arr[i * 3 + 1] = pt.y;
          arr[i * 3 + 2] = pt.z;
        }
        posAttr.needsUpdate = true;

        infinityWireTube.rotation.z = elapsed * 0.3;
        holoDiscMesh.rotation.z = -elapsed * 0.4;
        holoDiscMesh.scale.set(audioScale, audioScale, audioScale);
      }

      // 2. Animate Audio-Reactive 3D Matrix Image & Ribs
      if (audioMatrixGroup.visible) {
        // Vertex displacement on image
        const pos = matrixPlaneGeo.attributes.position;
        const arr = pos.array as Float32Array;
        const count = pos.count;
        const waveSpeed = rawPowerRef.current ? 4.5 : 2.5;

        for (let i = 0; i < count; i++) {
          const ox = matrixBasePos[i * 3];
          const oy = matrixBasePos[i * 3 + 1];
          const displacement =
            Math.sin(ox * 2.5 + elapsed * waveSpeed) * Math.cos(oy * 3.0 + elapsed * 2.0) * (0.15 + bassEnergy * 0.3);
          arr[i * 3 + 2] = displacement;
        }
        pos.needsUpdate = true;
        matrixPlaneGeo.computeVertexNormals();

        // Animate frequency ribs
        ribMeshes.forEach((rib, rIdx) => {
          const freqByte = audioData.raw[rIdx % audioData.raw.length] || 120;
          const h = Math.max(0.2, (freqByte / 255) * (rawPowerRef.current ? 2.2 : 1.4));
          rib.scale.y = h;
          rib.position.y = -0.9 + h * 0.5;
        });
      }

      // 3. Animate Codex Hologram Scan Rings
      if (codexHoloGroup.visible) {
        holoBook.rotation.y = elapsed * 0.5;
        holoBook.scale.set(audioScale, audioScale, audioScale);
        scanRings.forEach((ring, sIdx) => {
          ring.rotation.z = elapsed * (0.8 + sIdx * 0.3);
        });
      }

      // 4. Animate Chrono Core Gyros
      if (chronoCoreGroup.visible) {
        gyroRings.forEach((gyro, gIdx) => {
          const gSpeed = (gIdx + 1) * (rawPowerRef.current ? 0.7 : 0.4) + bassEnergy * 0.5;
          gyro.rotation.x += delta * gSpeed;
          gyro.rotation.y += delta * gSpeed * 0.7;
        });
        crystal.rotation.x = elapsed * 1.2;
        crystal.rotation.y = elapsed * 1.5;
        crystal.scale.set(audioScale, audioScale, audioScale);
      }

      // Animate Expanding Audio Shockwaves
      shockwaves.forEach((sw, wIdx) => {
        sw.scale += delta * (0.8 + bassEnergy * 1.2);
        if (sw.scale > 2.5) {
          sw.scale = 1.0;
        }
        sw.mesh.scale.set(sw.scale, sw.scale, 1);
        (sw.mesh.material as THREE.MeshBasicMaterial).opacity = Math.max(0, 0.6 * (1.0 - (sw.scale - 1.0) / 1.5));
      });

      // Pulse Laser Cone with Audio
      laserConeMat.opacity = (rawPowerRef.current ? 0.12 : 0.06) + bassEnergy * 0.15;

      renderer.render(scene, camera);
    };

    animate();

    // Periodic UI audio bar readout
    const uiInterval = setInterval(() => {
      const data = ambientAudio.getAudioReactivityData();
      setAudioLevelDisplay(Math.round(data.level * 100));

      // 10 representative frequency bars
      const bars = [];
      for (let b = 0; b < 10; b++) {
        const val = data.raw[b * 2] || Math.floor(Math.random() * 40 + 20);
        bars.push(Math.round((val / 255) * 100));
      }
      setFrequencyBars(bars);
    }, 120);

    const onResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 540;
      const newHeight = container.clientHeight || 540;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
      clearInterval(uiInterval);
      container.removeEventListener('pointerdown', onPointerDown);
      window.removeEventListener('pointermove', onPointerMove);
      window.removeEventListener('pointerup', onPointerUp);
      window.removeEventListener('resize', onResize);
      renderer.dispose();
      if (container.contains(renderer.domElement)) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div className="relative w-full rounded-2xl bg-[#070a14] border border-cyan-500/40 p-4 sm:p-6 shadow-[0_0_60px_rgba(6,182,212,0.2)] overflow-hidden">
      {/* Background Holographic Scanlines */}
      <div className="absolute inset-0 bg-[linear-gradient(rgba(0,240,255,0.03)_1px,transparent_1px)] bg-[size:100%_4px] pointer-events-none" />

      {/* Top Header / Mode Switcher */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 border-b border-neutral-800 pb-3 mb-3">
        <div className="flex items-center gap-2.5">
          <div className="p-2 rounded-xl bg-cyan-500/15 border border-cyan-500/40 text-cyan-400">
            <Radio className="w-4 h-4 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-2">
              <span className="text-xs font-mono font-bold uppercase tracking-wider text-cyan-400">
                Cyber Holographic Emitter
              </span>
              <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/15 text-amber-300 border border-amber-500/40">
                Audio-Reactive 3D
              </span>
            </div>
            <h3 className="text-sm font-semibold text-neutral-200">
              Raw Power Infinity Flow & Spatial Holograms
            </h3>
          </div>
        </div>

        {/* Raw Power Mode Switch */}
        <button
          onClick={() => {
            ambientAudio.playSound('seal');
            setIsRawPowerActive(!isRawPowerActive);
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-xl font-mono text-xs font-bold transition-all shadow-md ${
            isRawPowerActive
              ? 'bg-gradient-to-r from-amber-500 to-yellow-400 text-neutral-950 shadow-amber-500/20 scale-105'
              : 'bg-neutral-900 border border-neutral-700 text-neutral-400 hover:text-white'
          }`}
        >
          <Zap className="w-3.5 h-3.5 fill-current" />
          <span>{isRawPowerActive ? 'RAW POWER: OVERDRIVE' : 'Raw Power: Normal'}</span>
        </button>
      </div>

      {/* Hologram Presets Selector Bar */}
      <div className="relative z-10 flex flex-wrap items-center gap-1.5 p-1 bg-neutral-950/80 rounded-xl border border-neutral-800 text-xs font-mono mb-3">
        {[
          { id: 'infinity' as HologramMode, label: 'Infinity Flow Loop', icon: Sparkles },
          { id: 'audioMatrix' as HologramMode, label: '3D Audio Matrix', icon: Activity },
          { id: 'codexHolo' as HologramMode, label: 'Master Tome Holo', icon: Layers },
          { id: 'chronoCore' as HologramMode, label: '54m Chrono Core', icon: RotateCw },
        ].map(item => {
          const isActive = hologramMode === item.id;
          const Icon = item.icon;
          return (
            <button
              key={item.id}
              onClick={() => {
                ambientAudio.playSound('click');
                setHologramMode(item.id);
              }}
              className={`flex-1 min-w-[120px] flex items-center justify-center gap-1.5 py-1.5 px-2.5 rounded-lg transition-all ${
                isActive
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/50 font-bold shadow-sm'
                  : 'text-neutral-400 hover:text-neutral-200'
              }`}
            >
              <Icon className="w-3.5 h-3.5" />
              <span className="whitespace-nowrap">{item.label}</span>
            </button>
          );
        })}
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div
        ref={containerRef}
        className="relative w-full h-[420px] sm:h-[480px] rounded-xl overflow-hidden cursor-grab active:cursor-grabbing touch-none select-none bg-gradient-to-b from-[#090d18] to-[#04060c] border border-neutral-800/80 shadow-inner"
      >
        {/* Floating Cybernetic HUD Overlay */}
        <div className="absolute top-3 left-3 z-10 space-y-1.5 pointer-events-none font-mono text-[10px] text-neutral-400 bg-neutral-950/70 p-2.5 rounded-xl border border-neutral-800 backdrop-blur-sm">
          <div className="flex items-center gap-2">
            <span className="text-cyan-400 font-bold">MODE:</span>
            <span className="text-white uppercase">{hologramMode}</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-amber-400 font-bold">AUDIO LEVEL:</span>
            <span className="text-white">{audioLevelDisplay}% AMPLITUDE</span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-emerald-400 font-bold">FREQUENCY:</span>
            <span>432Hz HARMONIC FFT</span>
          </div>

          {/* Mini Equalizer Bar Graph */}
          <div className="flex items-end gap-1 h-5 pt-1">
            {frequencyBars.map((val, idx) => (
              <div
                key={idx}
                style={{ height: `${Math.max(15, val)}%` }}
                className="w-1.5 rounded-t bg-gradient-to-t from-cyan-500 to-amber-400 transition-all duration-100"
              />
            ))}
          </div>
        </div>

        {/* Orbit Hint */}
        <div className="absolute bottom-3 right-3 px-2.5 py-1 rounded-full bg-neutral-950/80 border border-neutral-800 text-[10px] font-mono text-neutral-500 pointer-events-none flex items-center gap-1.5">
          <RotateCw className="w-3 h-3 text-cyan-400 animate-spin" />
          <span>Interactive 3D Hologram Drag</span>
        </div>
      </div>

      {/* Bottom Footer Actions */}
      <div className="relative z-10 flex flex-wrap items-center justify-between gap-3 mt-4 pt-3 border-t border-neutral-800">
        <div className="text-xs font-mono text-neutral-400">
          Raw Power Engine: <span className="text-cyan-400 font-bold">320-Particle Lemniscate Conduit</span>
        </div>

        <div className="flex items-center gap-2">
          {onOpenFlyerDemo && (
            <button
              onClick={onOpenFlyerDemo}
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-cyan-950/60 hover:bg-cyan-900/60 border border-cyan-500/40 text-cyan-300 text-xs font-mono font-bold transition-all"
            >
              <Zap className="w-3.5 h-3.5 fill-current" />
              <span>$9 Flyer Demo</span>
            </button>
          )}

          {onOpenStorefront && (
            <button
              onClick={onOpenStorefront}
              className="flex items-center gap-1.5 px-3.5 py-1.5 rounded-xl bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-400 hover:to-amber-500 text-neutral-950 text-xs font-sans font-bold shadow-md transition-all hover:scale-105"
            >
              <span>Full Book ($29)</span>
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
