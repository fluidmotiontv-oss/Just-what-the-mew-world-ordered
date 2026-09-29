import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import { RotateCw, Zap, BookOpen, Layers, Sparkles } from 'lucide-react';
import { ambientAudio } from '../audio/ambientAudio';

interface ThreeHardcoverViewerProps {
  onOpenReader: () => void;
  onOpenFlyerDemo?: () => void;
}

export const ThreeHardcoverViewer: React.FC<ThreeHardcoverViewerProps> = ({
  onOpenReader,
  onOpenFlyerDemo,
}) => {
  const containerRef = useRef<HTMLDivElement>(null);
  const [viewMode, setViewMode] = useState<'flyer' | 'tome'>('flyer');
  const [isHovered, setIsHovered] = useState<boolean>(false);
  const modeRef = useRef<'flyer' | 'tome'>('flyer');

  // Keep ref in sync for animation loop
  useEffect(() => {
    modeRef.current = viewMode;
  }, [viewMode]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;
    const width = container.clientWidth || 480;
    const height = container.clientHeight || 580;

    // Scene & Camera
    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(45, width / height, 0.1, 100);
    camera.position.set(0, 0.2, 5.2);

    const renderer = new THREE.WebGLRenderer({
      antialias: true,
      alpha: true,
      powerPreference: 'high-performance',
    });
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.3;
    container.appendChild(renderer.domElement);

    // Lighting
    const ambientLight = new THREE.AmbientLight(0xfff8ee, 1.5);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffe6a3, 3.0);
    keyLight.position.set(4, 5, 4);
    scene.add(keyLight);

    const cyanRim = new THREE.DirectionalLight(0x00f0ff, 1.8);
    cyanRim.position.set(-4, -2, 3);
    scene.add(cyanRim);

    const goldPoint = new THREE.PointLight(0xf59e0b, 2.8, 14);
    goldPoint.position.set(0, 1.2, 2.5);
    scene.add(goldPoint);

    // Master Display Groups
    const masterGroup = new THREE.Group();
    scene.add(masterGroup);

    const bookGroup = new THREE.Group();
    const flyerGroup = new THREE.Group();
    masterGroup.add(bookGroup);
    masterGroup.add(flyerGroup);

    // ==========================================
    // 1. TOME MESH CREATION
    // ==========================================
    const textureLoader = new THREE.TextureLoader();
    const coverTexture = textureLoader.load(
      '/src/assets/images/ebook_master_cover_1790639564895.jpg',
      () => {
        coverTexture.colorSpace = THREE.SRGBColorSpace;
        coverTexture.anisotropy = 8;
      }
    );

    const bookWidth = 2.2;
    const bookHeight = 3.1;
    const bookDepth = 0.42;

    const frontCoverMat = new THREE.MeshStandardMaterial({
      map: coverTexture,
      roughness: 0.28,
      metalness: 0.25,
    });

    const spineAndBackMat = new THREE.MeshStandardMaterial({
      color: 0x0c131d,
      roughness: 0.4,
      metalness: 0.35,
    });

    const gildedPagesMat = new THREE.MeshStandardMaterial({
      color: 0xd4af37,
      roughness: 0.3,
      metalness: 0.85,
    });

    const bookMaterials = [
      gildedPagesMat,
      spineAndBackMat,
      gildedPagesMat,
      gildedPagesMat,
      frontCoverMat,
      spineAndBackMat,
    ];

    const bookGeo = new THREE.BoxGeometry(bookWidth, bookHeight, bookDepth);
    const bookMesh = new THREE.Mesh(bookGeo, bookMaterials);
    bookGroup.add(bookMesh);

    // Gold ribbon
    const ribbonGeo = new THREE.BoxGeometry(0.08, 1.1, 0.02);
    const ribbonMat = new THREE.MeshStandardMaterial({
      color: 0xe5c058,
      roughness: 0.2,
      metalness: 0.8,
    });
    const ribbon = new THREE.Mesh(ribbonGeo, ribbonMat);
    ribbon.position.set(0.35, -bookHeight / 2 - 0.35, 0);
    bookGroup.add(ribbon);

    // ==========================================
    // 2. RAW POWER WEBGL FLYER MESH CREATION
    // ==========================================
    // Aerodynamic floating tri-fold tactical flyer with glowing holographic chassis
    const flyerCanvas = document.createElement('canvas');
    flyerCanvas.width = 1024;
    flyerCanvas.height = 1024;
    const fctx = flyerCanvas.getContext('2d')!;

    // Background gradient
    const fgrad = fctx.createLinearGradient(0, 0, 1024, 1024);
    fgrad.addColorStop(0, '#0a0f1d');
    fgrad.addColorStop(0.5, '#050811');
    fgrad.addColorStop(1, '#020306');
    fctx.fillStyle = fgrad;
    fctx.fillRect(0, 0, 1024, 1024);

    // Subtle holographic grid lines
    fctx.strokeStyle = 'rgba(0, 240, 255, 0.15)';
    fctx.lineWidth = 2;
    for (let i = 0; i < 1024; i += 64) {
      fctx.beginPath();
      fctx.moveTo(i, 0);
      fctx.lineTo(i, 1024);
      fctx.stroke();
      fctx.beginPath();
      fctx.moveTo(0, i);
      fctx.lineTo(1024, i);
      fctx.stroke();
    }

    // Border Frame
    fctx.strokeStyle = '#f59e0b';
    fctx.lineWidth = 8;
    fctx.strokeRect(40, 40, 944, 944);

    // Header Kicker
    fctx.fillStyle = '#00f0ff';
    fctx.font = '700 24px monospace';
    fctx.textAlign = 'center';
    fctx.fillText('RAW POWER WEBGL FLYER // $9 SHORTENED DEMONSTRATION', 512, 120);

    // Big Punchy Title
    fctx.fillStyle = '#ffffff';
    fctx.font = '900 52px serif';
    fctx.fillText('JUST WHAT THE', 512, 220);
    fctx.fillText('NEW WORLD ORDERED', 512, 280);

    fctx.fillStyle = '#f59e0b';
    fctx.font = '700 36px monospace';
    fctx.fillText('RIGHT ON TIME....!', 512, 340);

    // 54m Chrono Glyph
    fctx.strokeStyle = 'rgba(245, 158, 11, 0.8)';
    fctx.lineWidth = 4;
    fctx.beginPath();
    fctx.arc(512, 530, 140, 0, Math.PI * 2);
    fctx.stroke();

    fctx.fillStyle = '#ffffff';
    fctx.font = '900 72px monospace';
    fctx.fillText('54m', 512, 555);

    fctx.fillStyle = 'rgba(0, 240, 255, 0.9)';
    fctx.font = '600 20px monospace';
    fctx.fillText('THE KINETIC INVARIANT', 512, 600);

    // Feature bullet points on flyer
    fctx.fillStyle = '#e2e8f0';
    fctx.font = '500 24px sans-serif';
    fctx.fillText('• 48-Page Distilled Operational Field Guide', 512, 720);
    fctx.fillText('• The 6-Minute Delta Buffer Implementation', 512, 765);
    fctx.fillText('• Direct VIP Pass to Upcoming Software Releases', 512, 810);

    // Origin stamp
    fctx.fillStyle = '#f59e0b';
    fctx.font = '700 20px monospace';
    fctx.fillText('WEST COAST NEW ZEALAND SOVEREIGN NODE · 2026', 512, 900);

    const flyerTexture = new THREE.CanvasTexture(flyerCanvas);
    flyerTexture.colorSpace = THREE.SRGBColorSpace;
    flyerTexture.anisotropy = 8;

    // Center Flyer Sheet
    const centerPanelGeo = new THREE.BoxGeometry(2.3, 3.1, 0.04);
    const centerPanelMat = new THREE.MeshStandardMaterial({
      map: flyerTexture,
      roughness: 0.2,
      metalness: 0.4,
      emissive: 0x051b2a,
      emissiveIntensity: 0.4,
    });
    const centerPanel = new THREE.Mesh(centerPanelGeo, centerPanelMat);
    flyerGroup.add(centerPanel);

    // Glowing Neon Hologram Ring around the Flyer
    const ringGeo = new THREE.TorusGeometry(1.9, 0.03, 8, 48);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x00f0ff,
      transparent: true,
      opacity: 0.75,
    });
    const chronoRing = new THREE.Mesh(ringGeo, ringMat);
    chronoRing.rotation.x = Math.PI / 2.5;
    flyerGroup.add(chronoRing);

    // Secondary Gold Orbit Ring
    const goldRingGeo = new THREE.TorusGeometry(1.6, 0.02, 8, 40);
    const goldRingMat = new THREE.MeshBasicMaterial({
      color: 0xf59e0b,
      transparent: true,
      opacity: 0.8,
    });
    const goldOrbit = new THREE.Mesh(goldRingGeo, goldRingMat);
    goldOrbit.rotation.y = Math.PI / 3;
    flyerGroup.add(goldOrbit);

    // Particle Swarm
    const particleCount = 80;
    const particleGeo = new THREE.BufferGeometry();
    const particlePos = new Float32Array(particleCount * 3);
    for (let i = 0; i < particleCount * 3; i += 3) {
      particlePos[i] = (Math.random() - 0.5) * 4.8;
      particlePos[i + 1] = (Math.random() - 0.5) * 5.2;
      particlePos[i + 2] = (Math.random() - 0.5) * 3.2;
    }
    particleGeo.setAttribute('position', new THREE.BufferAttribute(particlePos, 3));
    const particleMat = new THREE.PointsMaterial({
      color: 0x00f0ff,
      size: 0.045,
      transparent: true,
      opacity: 0.75,
      blending: THREE.AdditiveBlending,
    });
    const particles = new THREE.Points(particleGeo, particleMat);
    scene.add(particles);

    // Initial visibility state based on default viewMode
    bookGroup.visible = false;
    flyerGroup.visible = true;

    // Interaction Variables
    let isDragging = false;
    let prevMousePos = { x: 0, y: 0 };
    let targetRotY = -0.25;
    let targetRotX = 0.05;

    const onPointerDown = (e: PointerEvent) => {
      isDragging = true;
      prevMousePos = { x: e.clientX, y: e.clientY };
    };

    const onPointerMove = (e: PointerEvent) => {
      if (!isDragging) return;
      const dx = e.clientX - prevMousePos.x;
      const dy = e.clientY - prevMousePos.y;
      prevMousePos = { x: e.clientX, y: e.clientY };

      targetRotY += dx * 0.01;
      targetRotX += dy * 0.01;
      targetRotX = Math.max(-0.6, Math.min(0.6, targetRotX));
    };

    const onPointerUp = () => {
      isDragging = false;
    };

    container.addEventListener('pointerdown', onPointerDown);
    window.addEventListener('pointermove', onPointerMove);
    window.addEventListener('pointerup', onPointerUp);

    // Animation Loop
    let animId: number;
    const clock = new THREE.Clock();

    const animate = () => {
      animId = requestAnimationFrame(animate);
      const elapsed = clock.getElapsedTime();

      // Smooth transition between Tome and Flyer
      const isFlyer = modeRef.current === 'flyer';
      bookGroup.visible = !isFlyer;
      flyerGroup.visible = isFlyer;

      if (!isDragging) {
        const autoY = Math.sin(elapsed * 0.5) * 0.35 - 0.2;
        masterGroup.rotation.y += (autoY - masterGroup.rotation.y) * 0.04;
        masterGroup.rotation.x += (Math.sin(elapsed * 0.75) * 0.07 - masterGroup.rotation.x) * 0.04;
      } else {
        masterGroup.rotation.y += (targetRotY - masterGroup.rotation.y) * 0.12;
        masterGroup.rotation.x += (targetRotX - masterGroup.rotation.x) * 0.12;
      }

      masterGroup.position.y = Math.sin(elapsed * 1.5) * 0.09;

      // Animate kinetic rings on the flyer
      if (isFlyer) {
        chronoRing.rotation.z = elapsed * 0.8;
        goldOrbit.rotation.x = elapsed * 0.6;
        particleMat.color.setHex(0x00f0ff);
      } else {
        particleMat.color.setHex(0xf59e0b);
      }

      particles.rotation.y = elapsed * 0.035;
      renderer.render(scene, camera);
    };

    animate();

    const onResize = () => {
      if (!container) return;
      const newWidth = container.clientWidth || 480;
      const newHeight = container.clientHeight || 580;
      camera.aspect = newWidth / newHeight;
      camera.updateProjectionMatrix();
      renderer.setSize(newWidth, newHeight);
    };

    window.addEventListener('resize', onResize);

    return () => {
      cancelAnimationFrame(animId);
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
    <div className="relative w-full max-w-lg mx-auto flex flex-col items-center">
      {/* Viewport Mode Switcher Pill */}
      <div className="flex items-center gap-1 p-1 bg-neutral-900/90 backdrop-blur-md rounded-xl border border-neutral-800 text-xs font-mono mb-2 shadow-lg z-10">
        <button
          onClick={() => {
            ambientAudio.playSound('click');
            setViewMode('flyer');
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
            viewMode === 'flyer'
              ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 font-bold shadow-sm'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Zap className="w-3.5 h-3.5 text-cyan-400" />
          <span>Raw Power WebGL Flyer ($9 Demo)</span>
        </button>

        <button
          onClick={() => {
            ambientAudio.playSound('click');
            setViewMode('tome');
          }}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg transition-all ${
            viewMode === 'tome'
              ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 font-bold shadow-sm'
              : 'text-neutral-400 hover:text-neutral-200'
          }`}
        >
          <Layers className="w-3.5 h-3.5 text-amber-400" />
          <span>Master Hardcover Tome ($29)</span>
        </button>
      </div>

      {/* 3D WebGL Canvas Viewport */}
      <div
        ref={containerRef}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        className="relative w-full h-[460px] sm:h-[530px] cursor-grab active:cursor-grabbing touch-none select-none rounded-2xl overflow-hidden"
      >
        {/* Subtle Ambient Vignette */}
        <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(ellipse_at_center,transparent_45%,#080b11_85%)]" />

        {/* Hover Hint Pill */}
        <div className="absolute bottom-4 left-1/2 -translate-x-1/2 px-3.5 py-1.5 rounded-full bg-neutral-950/80 backdrop-blur-md border border-neutral-800 text-[11px] font-mono text-neutral-400 pointer-events-none flex items-center gap-2 shadow-lg">
          <RotateCw className="w-3 h-3 text-cyan-400 animate-spin" />
          <span>Drag to orbit {viewMode === 'flyer' ? '3D WebGL Flyer' : '3D Master Tome'}</span>
        </div>
      </div>

      {/* Action Strip directly below Tome / Flyer */}
      <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
        {onOpenFlyerDemo && (
          <button
            onClick={() => {
              ambientAudio.playSound('page');
              onOpenFlyerDemo();
            }}
            className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-400 hover:to-blue-400 text-neutral-950 font-bold text-xs font-sans tracking-wide shadow-lg shadow-cyan-500/20 transition-all hover:scale-105 active:scale-95"
          >
            <Zap className="w-4 h-4 fill-current" />
            <span>Launch $9 Demonstration</span>
          </button>
        )}

        <button
          onClick={() => {
            ambientAudio.playSound('page');
            onOpenReader();
          }}
          className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-neutral-900 hover:bg-neutral-800 border border-neutral-700 hover:border-amber-400 text-neutral-200 font-bold text-xs font-sans tracking-wide transition-all hover:scale-105 active:scale-95"
        >
          <BookOpen className="w-4 h-4 text-amber-400" />
          <span>Read Full Manuscript</span>
        </button>
      </div>
    </div>
  );
};
