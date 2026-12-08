import React, { useEffect, useRef, useState } from 'react';
import * as THREE from 'three';
import gsap from 'gsap';

interface GrowthDigitalXLoaderProps {
  onComplete?: () => void;
}

const BG_VERTEX = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const BG_FRAGMENT = `
  precision highp float;
  varying vec2 vUv;
  uniform float uTime;
  uniform float uWhiteMix;
  uniform float uOpacity;

  void main() {
    vec2 uv = vUv;
    vec2 center = vec2(0.5 + sin(uTime * 0.6) * 0.04, 0.5 + cos(uTime * 0.5) * 0.04);
    float dist = distance(uv, center);

    vec3 deepBlue = vec3(0.000, 0.231, 0.796);
    vec3 electricBlue = vec3(0.027, 0.333, 0.961);
    vec3 brightBlue = vec3(0.224, 0.482, 1.000);
    vec3 softBlue = vec3(0.471, 0.686, 1.000);

    vec3 blueAtmo = mix(brightBlue, electricBlue, smoothstep(0.0, 0.42, dist));
    blueAtmo = mix(blueAtmo, deepBlue, smoothstep(0.35, 0.85, dist));
    float topRightGlow = smoothstep(0.75, 0.1, distance(uv, vec2(0.82, 0.82)));
    blueAtmo = mix(blueAtmo, softBlue, topRightGlow * 0.45);

    vec3 warmWhite = vec3(0.980, 0.961, 0.957);
    vec3 finalCol = mix(blueAtmo, warmWhite, uWhiteMix);

    gl_FragColor = vec4(finalCol, uOpacity);
  }
`;

export const GrowthDigitalXLoader: React.FC<GrowthDigitalXLoaderProps> = ({
  onComplete,
}) => {
  const [complete, setComplete] = useState(false);

  const rootRef = useRef<HTMLDivElement | null>(null);
  const canvasHostRef = useRef<HTMLDivElement | null>(null);
  const wordmarkWrapRef = useRef<HTMLDivElement | null>(null);
  const lettersRef = useRef<HTMLSpanElement | null>(null);
  const xAnchorRef = useRef<HTMLSpanElement | null>(null);
  const domXRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) {
      setComplete(true);
      onComplete?.();
      return;
    }

    const host = canvasHostRef.current;
    if (!host) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        antialias: true,
        alpha: true,
        powerPreference: 'high-performance',
      });
    } catch {
      document.body.style.overflow = '';
      setComplete(true);
      onComplete?.();
      return;
    }

    const width = window.innerWidth;
    const height = window.innerHeight;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    host.appendChild(renderer.domElement);

    // 1. Background Shader Scene
    const bgScene = new THREE.Scene();
    const bgCam = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);
    const bgUniforms = {
      uTime: { value: 0 },
      uWhiteMix: { value: 0 },
      uOpacity: { value: 1 },
    };
    const bgGeo = new THREE.PlaneGeometry(2, 2);
    const bgMat = new THREE.ShaderMaterial({
      vertexShader: BG_VERTEX,
      fragmentShader: BG_FRAGMENT,
      uniforms: bgUniforms,
      transparent: true,
      depthWrite: false,
      depthTest: false,
    });
    bgScene.add(new THREE.Mesh(bgGeo, bgMat));

    // 2. Foreground 3D X Scene (Two crisp diagonal halves)
    const xScene = new THREE.Scene();
    const xCam = new THREE.PerspectiveCamera(40, width / height, 0.1, 100);
    xCam.position.set(0, 0, 8);

    const xGroup = new THREE.Group();
    xScene.add(xGroup);

    // Construct symmetrical X shape and split cleanly along diagonal y = x
    const createHalfShape = (upperLeft: boolean) => {
      const s = new THREE.Shape();
      // Exact X outer vertices in [-1, 1] space
      // Diagonal split along (-1,-1) -> (1,1)
      if (upperLeft) {
        s.moveTo(-0.85, 0.85);
        s.lineTo(-0.52, 0.85);
        s.lineTo(0.0, 0.22);
        s.lineTo(0.52, 0.85);
        s.lineTo(0.85, 0.85);
        s.lineTo(0.18, 0.18);
        s.lineTo(-0.18, -0.18);
        s.lineTo(-0.85, -0.85);
        s.lineTo(-0.85, -0.52);
        s.lineTo(-0.22, 0.0);
        s.lineTo(-0.85, 0.52);
        s.closePath();
      } else {
        s.moveTo(0.85, -0.85);
        s.lineTo(0.52, -0.85);
        s.lineTo(0.0, -0.22);
        s.lineTo(-0.52, -0.85);
        s.lineTo(-0.85, -0.85);
        s.lineTo(-0.18, -0.18);
        s.lineTo(0.18, 0.18);
        s.lineTo(0.85, 0.85);
        s.lineTo(0.85, 0.52);
        s.lineTo(0.22, 0.0);
        s.lineTo(0.85, -0.52);
        s.closePath();
      }
      return s;
    };

    const ulGeo = new THREE.ShapeGeometry(createHalfShape(true), 12);
    const lrGeo = new THREE.ShapeGeometry(createHalfShape(false), 12);

    const xMat = new THREE.MeshBasicMaterial({
      color: new THREE.Color('#FFFFFF'),
      transparent: true,
      opacity: 0,
    });

    const ulMesh = new THREE.Mesh(ulGeo, xMat);
    const lrMesh = new THREE.Mesh(lrGeo, xMat);
    xGroup.add(ulMesh, lrMesh);

    // Calculate starting world position & scale to match DOM X anchor seamlessly
    const isMobile = width < 768;
    let startWorldX = 1.4;
    let startScale = 0.28;
    if (xAnchorRef.current) {
      const rect = xAnchorRef.current.getBoundingClientRect();
      const ndcX = ((rect.left + rect.width / 2) / width) * 2 - 1;
      const vHeight = 2 * Math.tan((40 * Math.PI) / 360) * 8;
      const vWidth = vHeight * (width / height);
      startWorldX = (ndcX * vWidth) / 2;
      startScale = (rect.height / height) * vHeight * 0.62;
    }

    xGroup.position.set(startWorldX, 0, 0);
    xGroup.scale.setScalar(startScale);

    const targetWhiteColor = new THREE.Color('#FFFFFF');
    const targetBlueColor = new THREE.Color('#0755F5');
    const animState = { colorMix: 0, scale: startScale };

    const onResize = () => {
      const w = window.innerWidth;
      const h = window.innerHeight;
      renderer.setSize(w, h);
      xCam.aspect = w / h;
      xCam.updateProjectionMatrix();
    };
    window.addEventListener('resize', onResize);

    // Render loop at native 60-120fps
    renderer.autoClear = false;
    let animId = 0;
    const clock = new THREE.Clock();

    const renderFrame = () => {
      bgUniforms.uTime.value = clock.getElapsedTime();
      xMat.color.copy(targetWhiteColor).lerp(targetBlueColor, animState.colorMix);
      xGroup.scale.setScalar(animState.scale);

      renderer.clear();
      renderer.render(bgScene, bgCam);
      renderer.clearDepth();
      renderer.render(xScene, xCam);
      animId = requestAnimationFrame(renderFrame);
    };
    renderFrame();

    const ctx = gsap.context(() => {
      const tl = gsap.timeline({
        onComplete: () => {
          setComplete(true);
          onComplete?.();
        },
      });

      // 0.00 - 0.50s: Atmospheric Blue Background + Wordmark reveal
      tl.fromTo(
        bgUniforms.uOpacity,
        { value: 0 },
        { value: 1, duration: 0.45, ease: 'power2.out' },
        0
      )
        .fromTo(
          wordmarkWrapRef.current,
          { opacity: 0, scale: 0.96 },
          { opacity: 1, scale: 1, duration: 0.7, ease: 'power3.out', force3D: true },
          0.25
        )
        // Swap DOM X seamlessly to GPU 3D X
        .to(domXRef.current, { opacity: 0, duration: 0.05 }, 0.95)
        .to(xMat, { opacity: 1, duration: 0.05 }, 0.95)
        // 1.00 - 1.75s: X turns Electric Blue while Background smoothly transitions to #FAF5F4 White
        .to(
          animState,
          {
            colorMix: 1,
            duration: 0.75,
            ease: 'power2.inOut',
          },
          1.0
        )
        .to(
          bgUniforms.uWhiteMix,
          {
            value: 1,
            duration: 0.85,
            ease: 'power2.inOut',
          },
          1.0
        )
        // 1.15 - 1.65s: GROWTHDIGITAL letters glide softly away (pure GPU transform + opacity, zero blur jitter)
        .to(
          lettersRef.current,
          {
            opacity: 0,
            x: -24,
            duration: 0.55,
            ease: 'power3.inOut',
            force3D: true,
          },
          1.15
        )
        // 1.45 - 2.65s: Crisp GPU 3D X centers and expands smoothly toward camera
        .to(
          xGroup.position,
          {
            x: 0,
            y: 0,
            duration: 1.15,
            ease: 'power3.inOut',
          },
          1.45
        )
        .to(
          animState,
          {
            scale: isMobile ? 1.55 : 2.25,
            duration: 1.2,
            ease: 'power3.inOut',
          },
          1.45
        )
        // 2.65 - 3.85s: Smooth diagonal split of the two 3D X halves + white curtain dissolve
        .to(
          ulMesh.position,
          {
            x: -3.2,
            y: 3.2,
            duration: 1.05,
            ease: 'expo.inOut',
          },
          2.65
        )
        .to(
          lrMesh.position,
          {
            x: 3.2,
            y: -3.2,
            duration: 1.05,
            ease: 'expo.inOut',
          },
          2.65
        )
        .to(
          xMat,
          {
            opacity: 0,
            duration: 0.7,
            ease: 'power2.inOut',
          },
          3.05
        )
        .to(
          bgUniforms.uOpacity,
          {
            value: 0,
            duration: 0.9,
            ease: 'power2.out',
            onStart: () => {
              if (rootRef.current) {
                rootRef.current.style.pointerEvents = 'none';
              }
            },
          },
          2.85
        );
    }, rootRef);

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('resize', onResize);
      ctx.revert();
      bgGeo.dispose();
      bgMat.dispose();
      ulGeo.dispose();
      lrGeo.dispose();
      xMat.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === host) {
        host.removeChild(renderer.domElement);
      }
    };
  }, [onComplete]);

  if (complete) return null;

  return (
    <div
      ref={rootRef}
      className="fixed inset-0 w-screen h-[100svh] z-[10000] overflow-hidden flex items-center justify-center pointer-events-auto"
      aria-label="Loading GrowthDigitalX"
      role="status"
    >
      {/* Full-Screen 60-120fps Three.js WebGL Canvas */}
      <div ref={canvasHostRef} className="absolute inset-0 pointer-events-none" />

      {/* Centered Brand Wordmark */}
      <div
        ref={wordmarkWrapRef}
        className="relative z-20 flex items-center justify-center select-none px-4"
      >
        <span
          ref={lettersRef}
          className="font-display font-semibold text-[22px] sm:text-[34px] lg:text-[42px] uppercase text-white tracking-[0.1em]"
        >
          GROWTHDIGITAL
        </span>
        <span
          ref={xAnchorRef}
          className="ml-1.5 sm:ml-2 inline-flex items-center justify-center font-display font-bold text-[26px] sm:text-[38px] lg:text-[46px] leading-none text-white"
        >
          <span ref={domXRef}>X</span>
        </span>
      </div>
    </div>
  );
};
