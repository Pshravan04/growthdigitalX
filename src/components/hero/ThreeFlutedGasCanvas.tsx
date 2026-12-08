import React, { useEffect, useRef } from 'react';
import * as THREE from 'three';

interface ThreeFlutedGasCanvasProps {
  className?: string;
}

const VERTEX_SHADER = `
  varying vec2 vUv;
  void main() {
    vUv = uv;
    gl_Position = vec4(position, 1.0);
  }
`;

const FRAGMENT_SHADER = `
  precision highp float;

  varying vec2 vUv;
  uniform float uTime;
  uniform vec2 uMouse;
  uniform vec2 uResolution;
  uniform float uHover;

  // Smooth 2D hash & value noise for gaseous diffusion
  float hash(vec2 p) {
    return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
  }

  float noise(vec2 p) {
    vec2 i = floor(p);
    vec2 f = fract(p);
    vec2 u = f * f * (3.0 - 2.0 * f);
    return mix(
      mix(hash(i + vec2(0.0, 0.0)), hash(i + vec2(1.0, 0.0)), u.x),
      mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), u.x),
      u.y
    );
  }

  float fbm(vec2 p) {
    float v = 0.0;
    float a = 0.5;
    mat2 rot = mat2(0.8, 0.6, -0.6, 0.8);
    for (int i = 0; i < 4; i++) {
      v += a * noise(p);
      p = rot * p * 2.02;
      a *= 0.5;
    }
    return v;
  }

  void main() {
    vec2 uv = vUv;
    float aspect = uResolution.x / max(uResolution.y, 1.0);

    // 5 vertical fluted glass ribs
    float numRibs = 5.0;
    float ribIndex = floor(uv.x * numRibs);
    float ribLocal = fract(uv.x * numRibs);

    // Cylindrical lens refraction per rib: steps the sphere horizontally & vertically
    float lensCurve = sin(ribLocal * 3.14159265);
    float ribStepX = (ribIndex - 2.0) * 0.055;
    float ribStepY = (mod(ribIndex, 2.0) - 0.5) * 0.035 + (ribIndex - 2.0) * 0.015;

    vec2 refractedUv = uv;
    refractedUv.x += ribStepX - (ribLocal - 0.5) * 0.07 * lensCurve;
    refractedUv.y += ribStepY;

    // Mouse attraction & gaseous swirl
    vec2 mouseDelta = refractedUv - uMouse;
    mouseDelta.x *= aspect;
    float mouseDist = length(mouseDelta);
    float mouseForce = exp(-mouseDist * 2.6) * uHover;

    vec2 swirlOffset = vec2(
      fbm(refractedUv * 2.4 + vec2(uTime * 0.14, -uTime * 0.1)),
      fbm(refractedUv * 2.4 + vec2(-uTime * 0.12, uTime * 0.15) + 4.2)
    ) - 0.5;

    vec2 gasUv = refractedUv + swirlOffset * 0.16 - mouseDelta * (0.09 * mouseForce);

    // Primary cobalt blue gaseous sphere centered on right-middle
    vec2 center = vec2(0.62, 0.50);
    vec2 p = gasUv - center;
    p.x *= aspect * 0.88;

    float dist = length(p);

    // Soft multi-layered gaseous falloff
    float core = smoothstep(0.56, 0.12, dist + swirlOffset.x * 0.08);
    float halo = smoothstep(0.76, 0.22, dist + swirlOffset.y * 0.1);

    // Secondary cursor-following luminous gas pocket
    float mouseGas = exp(-mouseDist * 3.2) * 0.42 * uHover;

    // Smoothly feather left edge into #FAF5F4 so there is zero vertical seam
    float leftFeather = smoothstep(0.0, 0.16, uv.x);
    float density = clamp((core * 0.85 + halo * 0.42 + mouseGas) * leftFeather, 0.0, 1.0);

    // Colors: Warm Alabaster (#FAF5F4) -> Soft Blue (#5D98FF) -> Electric Cobalt (#0755F5) -> Deep Blue (#003BCB)
    vec3 bgCol = vec3(0.980, 0.961, 0.957);
    vec3 softBlue = vec3(0.365, 0.596, 1.000);
    vec3 electricBlue = vec3(0.027, 0.333, 0.961);
    vec3 deepBlue = vec3(0.000, 0.231, 0.796);

    vec3 gasColor = mix(bgCol, softBlue, smoothstep(0.0, 0.38, density));
    gasColor = mix(gasColor, electricBlue, smoothstep(0.28, 0.72, density));
    gasColor = mix(gasColor, deepBlue, smoothstep(0.65, 1.0, density));

    // Specular glass edge highlight on left boundary of each fluted rib
    float edgeGlow = pow(1.0 - ribLocal, 18.0) * 0.65;
    float verticalFade = smoothstep(0.0, 0.25, uv.y) * smoothstep(1.0, 0.75, uv.y);
    gasColor = mix(gasColor, vec3(1.0), edgeGlow * (0.35 + 0.65 * verticalFade));

    // Subtle glass sheen across each rib
    gasColor += vec3(0.03) * lensCurve * density;

    gl_FragColor = vec4(gasColor, 1.0);
  }
`;

export const ThreeFlutedGasCanvas: React.FC<ThreeFlutedGasCanvasProps> = ({ className = '' }) => {
  const containerRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: 'high-performance' });
    } catch {
      return;
    }

    const scene = new THREE.Scene();
    const camera = new THREE.OrthographicCamera(-1, 1, 1, -1, 0, 1);

    const width = container.clientWidth || 700;
    const height = container.clientHeight || 700;

    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    renderer.setSize(width, height);
    container.appendChild(renderer.domElement);

    const uniforms = {
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0.6, 0.5) },
      uResolution: { value: new THREE.Vector2(width, height) },
      uHover: { value: 0.35 },
    };

    const material = new THREE.ShaderMaterial({
      vertexShader: VERTEX_SHADER,
      fragmentShader: FRAGMENT_SHADER,
      uniforms,
      depthWrite: false,
      depthTest: false,
    });

    const geometry = new THREE.PlaneGeometry(2, 2);
    const mesh = new THREE.Mesh(geometry, material);
    scene.add(mesh);

    const targetMouse = new THREE.Vector2(0.6, 0.5);
    let targetHover = 0.35;

    const onPointerMove = (e: MouseEvent) => {
      const rect = container.getBoundingClientRect();
      const nx = (e.clientX - rect.left) / Math.max(rect.width, 1);
      const ny = 1.0 - (e.clientY - rect.top) / Math.max(rect.height, 1);
      targetMouse.set(nx, ny);
      targetHover = 1.0;
    };

    const onPointerLeave = () => {
      targetHover = 0.35;
    };

    window.addEventListener('mousemove', onPointerMove, { passive: true });
    container.addEventListener('mouseleave', onPointerLeave);

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 700;
      const h = container.clientHeight || 700;
      renderer.setSize(w, h);
      uniforms.uResolution.value.set(w, h);
    };
    window.addEventListener('resize', onResize);

    let animId = 0;
    const clock = new THREE.Clock();

    const animate = () => {
      const dt = clock.getDelta();
      if (!prefersReduced) {
        uniforms.uTime.value += dt;
        uniforms.uMouse.value.lerp(targetMouse, 0.06);
        uniforms.uHover.value += (targetHover - uniforms.uHover.value) * 0.05;
      }
      renderer.render(scene, camera);
      animId = requestAnimationFrame(animate);
    };
    animate();

    return () => {
      cancelAnimationFrame(animId);
      window.removeEventListener('mousemove', onPointerMove);
      container.removeEventListener('mouseleave', onPointerLeave);
      window.removeEventListener('resize', onResize);
      geometry.dispose();
      material.dispose();
      renderer.dispose();
      if (renderer.domElement.parentNode === container) {
        container.removeChild(renderer.domElement);
      }
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className={`w-full h-full ${className}`}
      aria-label="Interactive Three.js fluted glass cobalt gas simulation"
    />
  );
};
