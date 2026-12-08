import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

interface ThreeXCanvasProps {
  triggerRef?: React.RefObject<HTMLElement | null>;
}

export const ThreeXCanvas: React.FC<ThreeXCanvasProps> = ({ triggerRef }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let renderer: THREE.WebGLRenderer;

    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const width = container.clientWidth || 500;
    const height = container.clientHeight || 500;

    const camera = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    camera.position.set(0, 0, 7.2);

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    // Lighting: Crisp studio white + Electric Blue rim light
    const ambientLight = new THREE.AmbientLight(0xffffff, 1.4);
    scene.add(ambientLight);

    const keyLight = new THREE.DirectionalLight(0xffffff, 2.2);
    keyLight.position.set(5, 6, 7);
    scene.add(keyLight);

    const blueRimLight = new THREE.PointLight(0x0057ff, 14, 18);
    blueRimLight.position.set(-2.5, -1.5, 3.2);
    scene.add(blueRimLight);

    const blueTopLight = new THREE.PointLight(0x3b82f6, 10, 16);
    blueTopLight.position.set(3, 3, -2);
    scene.add(blueTopLight);

    // Master 3D X Group
    const xGroup = new THREE.Group();
    scene.add(xGroup);

    // Obsidian Black Architectural Material
    const obsidianMat = new THREE.MeshPhysicalMaterial({
      color: 0x09090b,
      metalness: 0.72,
      roughness: 0.22,
      clearcoat: 0.85,
      clearcoatRoughness: 0.12,
    });

    // Electric Blue Core Material
    const blueCoreMat = new THREE.MeshStandardMaterial({
      color: 0x0057ff,
      emissive: 0x0057ff,
      emissiveIntensity: 1.35,
      metalness: 0.3,
      roughness: 0.2,
    });

    // Wireframe Edge Material
    const edgeMat = new THREE.LineBasicMaterial({
      color: 0x0057ff,
      transparent: true,
      opacity: 0.45,
    });

    // Blade A (+45 deg)
    const bladeAGeo = new THREE.BoxGeometry(0.68, 3.85, 0.68);
    const bladeA = new THREE.Mesh(bladeAGeo, obsidianMat);
    bladeA.rotation.z = Math.PI / 4;
    const bladeAEdges = new THREE.LineSegments(new THREE.EdgesGeometry(bladeAGeo), edgeMat);
    bladeA.add(bladeAEdges);

    // Blade B (-45 deg, offset slightly in Z for sculptural depth)
    const bladeBGeo = new THREE.BoxGeometry(0.68, 3.85, 0.68);
    const bladeB = new THREE.Mesh(bladeBGeo, obsidianMat);
    bladeB.rotation.z = -Math.PI / 4;
    bladeB.position.z = 0.14;
    const bladeBEdges = new THREE.LineSegments(new THREE.EdgesGeometry(bladeBGeo), edgeMat);
    bladeB.add(bladeBEdges);

    // Blue Energy Core Strip inside intersection
    const coreGeo = new THREE.OctahedronGeometry(0.46, 0);
    const coreMesh = new THREE.Mesh(coreGeo, blueCoreMat);

    // Orbiting Architectural Ring
    const ringGeo = new THREE.TorusGeometry(2.35, 0.014, 16, 100);
    const ringMat = new THREE.MeshBasicMaterial({
      color: 0x0057ff,
      transparent: true,
      opacity: 0.32,
    });
    const orbitRing = new THREE.Mesh(ringGeo, ringMat);
    orbitRing.rotation.x = Math.PI / 2.6;
    orbitRing.rotation.y = Math.PI / 8;

    // Floating 3D Data Nodes
    const nodesGroup = new THREE.Group();
    const nodeGeo = new THREE.BoxGeometry(0.11, 0.11, 0.11);
    for (let i = 0; i < 14; i++) {
      const mat = i % 3 === 0 ? blueCoreMat : obsidianMat;
      const node = new THREE.Mesh(nodeGeo, mat);
      const angle = (i / 14) * Math.PI * 2;
      const radius = 2.1 + (i % 3) * 0.42;
      node.position.set(
        Math.cos(angle) * radius,
        Math.sin(angle) * (radius * 0.65),
        ((i % 5) - 2) * 0.45
      );
      nodesGroup.add(node);
    }

    xGroup.add(bladeA, bladeB, coreMesh, orbitRing, nodesGroup);

    // Pointer tracking
    const pointer = { x: 0, y: 0, targetX: 0, targetY: 0 };
    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      pointer.targetX = ((e.clientX - rect.left) / rect.width - 0.5) * 2;
      pointer.targetY = ((e.clientY - rect.top) / rect.height - 0.5) * 2;
    };
    window.addEventListener('mousemove', onPointerMove, { passive: true });

    // ScrollTrigger 3D choreography
    const scrollState = { progress: 0 };
    let st: ScrollTrigger | null = null;
    if (!prefersReduced && triggerRef?.current) {
      st = ScrollTrigger.create({
        trigger: triggerRef.current,
        start: 'top top',
        end: 'bottom top',
        scrub: 0.8,
        onUpdate: (self) => {
          scrollState.progress = self.progress;
        },
      });
    }

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 500;
      const h = container.clientHeight || 500;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const elapsed = clock.getElapsedTime();

      pointer.x += (pointer.targetX - pointer.x) * 0.06;
      pointer.y += (pointer.targetY - pointer.y) * 0.06;

      const sp = scrollState.progress;

      if (!prefersReduced) {
        xGroup.rotation.y = elapsed * 0.28 + pointer.x * 0.55 + sp * 1.4;
        xGroup.rotation.x = -pointer.y * 0.35 + sp * 0.4;
        coreMesh.rotation.y = -elapsed * 0.9;
        coreMesh.rotation.x = elapsed * 0.5;
        orbitRing.rotation.z = elapsed * 0.25;
        nodesGroup.rotation.y = -elapsed * 0.18;

        // Scroll splits the X blades subtly in 3D space
        bladeA.position.x = -sp * 0.45;
        bladeB.position.x = sp * 0.45;
        bladeB.position.z = 0.14 + sp * 0.55;
      }

      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      st?.kill();
      window.removeEventListener('mousemove', onPointerMove);
      window.removeEventListener('resize', onResize);
      bladeAGeo.dispose();
      bladeBGeo.dispose();
      coreGeo.dispose();
      ringGeo.dispose();
      nodeGeo.dispose();
      obsidianMat.dispose();
      blueCoreMat.dispose();
      edgeMat.dispose();
      ringMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, [triggerRef]);

  return (
    <div
      ref={containerRef}
      className="w-full h-[380px] sm:h-[480px] lg:h-[580px] relative select-none"
      aria-label="Interactive 3D GrowthDigitalX sculpture"
    />
  );
};
