"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Rotate3d } from "lucide-react";
import { useTheme } from "../providers/ThemeProvider";

// Deterministic PRNG (Mulberry32) for balanced, reproducible constellation layout
function createSeededRandom(seed: number) {
  let state = seed >>> 0;
  return () => {
    state |= 0;
    state = (state + 0x6d2b79f5) | 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

type GlobePalette = {
  navy: THREE.Color;
  royal: THREE.Color;
  cyan: THREE.Color;
  farTint: THREE.Color;
  ringFill: THREE.Color;
  atmosphere: THREE.Color;
  lineBaseAlpha: number;
  nodeBaseAlpha: number;
  glowBoost: number;
};

function getPalette(isDark: boolean): GlobePalette {
  if (isDark) {
    return {
      navy: new THREE.Color("#4B83F2"),
      royal: new THREE.Color("#6CA8FF"),
      cyan: new THREE.Color("#22D3EE"),
      farTint: new THREE.Color("#1E3A7A"),
      ringFill: new THREE.Color("#081124"),
      atmosphere: new THREE.Color("#38BDF8"),
      lineBaseAlpha: 0.72,
      nodeBaseAlpha: 1.0,
      glowBoost: 1.25,
    };
  }
  return {
    navy: new THREE.Color("#142B59"),
    royal: new THREE.Color("#285BC7"),
    cyan: new THREE.Color("#0EA5E9"),
    farTint: new THREE.Color("#9BB8EB"),
    ringFill: new THREE.Color("#F8FAFF"),
    atmosphere: new THREE.Color("#285BC7"),
    lineBaseAlpha: 0.62,
    nodeBaseAlpha: 0.96,
    glowBoost: 0.9,
  };
}

const NODE_VERTEX_SHADER = /* glsl */ `
  attribute float aSize;
  attribute float aType;
  attribute float aPhase;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uPixelRatio;
  uniform float uReducedMotion;

  varying float vDepth;
  varying float vType;
  varying float vPulse;
  varying float vColorMix;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    // Normalize depth across sphere radius (~1.42) relative to camera at z = 4.3
    float zOffset = mvPosition.z + 4.3;
    vDepth = clamp(smoothstep(-1.55, 1.45, zOffset), 0.0, 1.0);
    vType = aType;
    vColorMix = aColorMix;

    float wave = uReducedMotion > 0.5 ? 0.5 : (0.5 + 0.5 * sin(uTime * 1.9 + aPhase));
    vPulse = wave;

    float depthScale = mix(0.62, 1.18, vDepth);
    float pulseScale = aType > 1.5 ? mix(0.92, 1.16, wave) : 1.0;
    gl_PointSize = aSize * depthScale * pulseScale * uPixelRatio * (3.9 / max(-mvPosition.z, 0.5));
  }
`;

const NODE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorNavy;
  uniform vec3 uColorRoyal;
  uniform vec3 uColorCyan;
  uniform vec3 uColorFar;
  uniform vec3 uRingFill;
  uniform float uNodeAlpha;
  uniform float uGlowBoost;

  varying float vDepth;
  varying float vType;
  varying float vPulse;
  varying float vColorMix;

  void main() {
    vec2 uv = gl_PointCoord - vec2(0.5);
    float dist = length(uv);
    if (dist > 0.5) discard;

    // Blend primary color from navy -> royal -> cyan
    vec3 frontColor = vColorMix < 0.5
      ? mix(uColorNavy, uColorRoyal, vColorMix * 2.0)
      : mix(uColorRoyal, uColorCyan, (vColorMix - 0.5) * 2.0);

    vec3 color = mix(uColorFar, frontColor, mix(0.25, 1.0, vDepth));
    float depthAlpha = mix(0.18, 1.0, pow(vDepth, 1.15));

    float alpha = 0.0;

    if (vType > 1.5) {
      // Type 2: Glowing hub node with crisp core + soft luminous halo
      float core = 1.0 - smoothstep(0.16, 0.25, dist);
      float halo = exp(-dist * 5.2) * mix(0.32, 0.68, vPulse) * uGlowBoost;
      color = mix(color, uColorCyan, halo * 0.45);
      alpha = clamp(core + halo * 0.75, 0.0, 1.0);
    } else if (vType > 0.5) {
      // Type 1: Hollow ring node (matches architectural network aesthetic)
      float outer = 1.0 - smoothstep(0.38, 0.47, dist);
      float inner = 1.0 - smoothstep(0.2, 0.28, dist);
      float ring = clamp(outer - inner, 0.0, 1.0);
      color = mix(color, uRingFill, inner * 0.9);
      alpha = max(ring, inner * 0.85);
    } else {
      // Type 0: Clean solid network particle
      float dotMask = 1.0 - smoothstep(0.26, 0.42, dist);
      float subtleGlow = exp(-dist * 6.5) * 0.18 * vPulse;
      alpha = clamp(dotMask + subtleGlow, 0.0, 1.0);
    }

    float finalAlpha = alpha * depthAlpha * uNodeAlpha;
    if (finalAlpha < 0.01) discard;
    gl_FragColor = vec4(color, finalAlpha);
  }
`;

const LINE_VERTEX_SHADER = /* glsl */ `
  attribute float aEdgeT;
  attribute float aDashed;
  attribute float aPhase;
  attribute float aColorMix;

  uniform float uTime;
  uniform float uReducedMotion;

  varying float vDepth;
  varying float vEdgeT;
  varying float vDashed;
  varying float vShimmer;
  varying float vColorMix;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    gl_Position = projectionMatrix * mvPosition;

    float zOffset = mvPosition.z + 4.3;
    vDepth = clamp(smoothstep(-1.55, 1.45, zOffset), 0.0, 1.0);
    vEdgeT = aEdgeT;
    vDashed = aDashed;
    vColorMix = aColorMix;

    float shimmer = uReducedMotion > 0.5
      ? 0.0
      : pow(0.5 + 0.5 * sin(uTime * 1.4 + aPhase + aEdgeT * 3.14159), 4.0);
    vShimmer = shimmer;
  }
`;

const LINE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColorNavy;
  uniform vec3 uColorRoyal;
  uniform vec3 uColorCyan;
  uniform vec3 uColorFar;
  uniform float uLineAlpha;

  varying float vDepth;
  varying float vEdgeT;
  varying float vDashed;
  varying float vShimmer;
  varying float vColorMix;

  void main() {
    // Crisp dashed segments for ~30% of connections
    if (vDashed > 0.5) {
      float pattern = fract(vEdgeT * 7.0);
      if (pattern > 0.56) discard;
    }

    vec3 frontColor = mix(uColorRoyal, uColorNavy, vColorMix * 0.55);
    frontColor = mix(frontColor, uColorCyan, vShimmer * 0.45);

    vec3 color = mix(uColorFar, frontColor, mix(0.22, 1.0, vDepth));
    float depthAlpha = mix(0.08, 0.92, pow(vDepth, 1.35));
    float alpha = (depthAlpha + vShimmer * 0.14 * vDepth) * uLineAlpha;

    if (alpha < 0.01) discard;
    gl_FragColor = vec4(color, alpha);
  }
`;

const ATMOSPHERE_VERTEX_SHADER = /* glsl */ `
  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    vec4 mvPosition = modelViewMatrix * vec4(position, 1.0);
    vNormal = normalize(normalMatrix * normal);
    vViewDir = normalize(-mvPosition.xyz);
    gl_Position = projectionMatrix * mvPosition;
  }
`;

const ATMOSPHERE_FRAGMENT_SHADER = /* glsl */ `
  uniform vec3 uColor;
  uniform float uOpacity;

  varying vec3 vNormal;
  varying vec3 vViewDir;

  void main() {
    float fresnel = pow(1.0 - max(dot(vNormal, vViewDir), 0.0), 3.2);
    float alpha = fresnel * uOpacity;
    if (alpha < 0.005) discard;
    gl_FragColor = vec4(uColor, alpha);
  }
`;

type UniformRefs = {
  nodeUniforms: {
    uTime: { value: number };
    uPixelRatio: { value: number };
    uReducedMotion: { value: number };
    uColorNavy: { value: THREE.Color };
    uColorRoyal: { value: THREE.Color };
    uColorCyan: { value: THREE.Color };
    uColorFar: { value: THREE.Color };
    uRingFill: { value: THREE.Color };
    uNodeAlpha: { value: number };
    uGlowBoost: { value: number };
  };
  lineUniforms: {
    uTime: { value: number };
    uReducedMotion: { value: number };
    uColorNavy: { value: THREE.Color };
    uColorRoyal: { value: THREE.Color };
    uColorCyan: { value: THREE.Color };
    uColorFar: { value: THREE.Color };
    uLineAlpha: { value: number };
  };
  atmosphereUniforms: {
    uColor: { value: THREE.Color };
    uOpacity: { value: number };
  };
};

export default function InteractiveNetworkGlobe() {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const uniformsRef = useRef<UniformRefs | null>(null);
  const requestRenderRef = useRef<(() => void) | null>(null);
  const [isDragging, setIsDragging] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [webglSupported] = useState(() => {
    if (typeof window === "undefined") return true;
    try {
      const testCanvas = document.createElement("canvas");
      return Boolean(
        window.WebGLRenderingContext &&
          (testCanvas.getContext("webgl2") || testCanvas.getContext("webgl"))
      );
    } catch {
      return false;
    }
  });
  const { theme } = useTheme();
  const isDarkRef = useRef(theme === "dark");

  // Smoothly update shader colors when Light/Dark mode toggles without rebuilding WebGL
  useEffect(() => {
    isDarkRef.current = theme === "dark";
    const refs = uniformsRef.current;
    if (!refs) return;

    const palette = getPalette(theme === "dark");
    refs.nodeUniforms.uColorNavy.value.copy(palette.navy);
    refs.nodeUniforms.uColorRoyal.value.copy(palette.royal);
    refs.nodeUniforms.uColorCyan.value.copy(palette.cyan);
    refs.nodeUniforms.uColorFar.value.copy(palette.farTint);
    refs.nodeUniforms.uRingFill.value.copy(palette.ringFill);
    refs.nodeUniforms.uNodeAlpha.value = palette.nodeBaseAlpha;
    refs.nodeUniforms.uGlowBoost.value = palette.glowBoost;

    refs.lineUniforms.uColorNavy.value.copy(palette.navy);
    refs.lineUniforms.uColorRoyal.value.copy(palette.royal);
    refs.lineUniforms.uColorCyan.value.copy(palette.cyan);
    refs.lineUniforms.uColorFar.value.copy(palette.farTint);
    refs.lineUniforms.uLineAlpha.value = palette.lineBaseAlpha;

    refs.atmosphereUniforms.uColor.value.copy(palette.atmosphere);
    refs.atmosphereUniforms.uOpacity.value = theme === "dark" ? 0.22 : 0.12;

    requestRenderRef.current?.();
  }, [theme]);

  useEffect(() => {
    if (!webglSupported) return;
    const container = containerRef.current;
    if (!container) return;

    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    let reducedMotion = motionQuery.matches;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({
        alpha: true,
        antialias: true,
        powerPreference: "high-performance",
      });
    } catch {
      return;
    }

    const getPixelRatio = () => Math.min(window.devicePixelRatio || 1, 2);
    let pixelRatio = getPixelRatio();
    renderer.setPixelRatio(pixelRatio);
    renderer.setClearColor(0x000000, 0);

    const canvas = renderer.domElement;
    canvas.style.width = "100%";
    canvas.style.height = "100%";
    canvas.style.display = "block";
    container.appendChild(canvas);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 100);
    camera.position.set(0, 0, 4.3);

    const globeGroup = new THREE.Group();
    // Initial pleasant tilt so constellations frame diagonally across viewport
    globeGroup.rotation.set(0.24, -0.45, 0.08);
    scene.add(globeGroup);

    // Adaptive density based on device capability & viewport
    const isCompactViewport = window.innerWidth < 640;
    const lowCores =
      typeof navigator.hardwareConcurrency === "number" &&
      navigator.hardwareConcurrency <= 4;
    const nodeCount = isCompactViewport || lowCores ? 175 : 245;
    const radius = 1.42;

    const rand = createSeededRandom(20260418);

    // Create 18 organic cluster attractors on the sphere to mimic natural constellation density
    const attractorCount = 18;
    const attractors: THREE.Vector3[] = [];
    const goldenAngle = Math.PI * (3 - Math.sqrt(5));
    for (let i = 0; i < attractorCount; i++) {
      const y = 1 - (i / (attractorCount - 1)) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i + (rand() - 0.5) * 0.4;
      attractors.push(
        new THREE.Vector3(
          Math.cos(theta) * r,
          y,
          Math.sin(theta) * r
        ).normalize()
      );
    }

    // Generate spherical nodes with Fibonacci base + organic cluster pull
    const nodes: THREE.Vector3[] = [];
    const positions = new Float32Array(nodeCount * 3);
    const sizes = new Float32Array(nodeCount);
    const types = new Float32Array(nodeCount);
    const phases = new Float32Array(nodeCount);
    const colorMixes = new Float32Array(nodeCount);

    for (let i = 0; i < nodeCount; i++) {
      const y = 1 - ((i + 0.5) / nodeCount) * 2;
      const r = Math.sqrt(Math.max(0, 1 - y * y));
      const theta = goldenAngle * i;
      const p = new THREE.Vector3(
        Math.cos(theta) * r,
        y,
        Math.sin(theta) * r
      );

      // Find nearest cluster attractor and gently pull point toward it for organic constellations
      let nearest = attractors[0];
      let maxDot = -2;
      for (let a = 0; a < attractors.length; a++) {
        const d = p.dot(attractors[a]);
        if (d > maxDot) {
          maxDot = d;
          nearest = attractors[a];
        }
      }
      const pull = 0.18 + rand() * 0.24;
      p.lerp(nearest, pull).normalize();

      // Tiny radial variation (0.985..1.015) adds subtle micro-depth
      const rJitter = radius * (0.988 + rand() * 0.024);
      p.multiplyScalar(rJitter);
      nodes.push(p);

      positions[i * 3] = p.x;
      positions[i * 3 + 1] = p.y;
      positions[i * 3 + 2] = p.z;

      const roll = rand();
      if (roll > 0.8) {
        // Glowing hub node
        types[i] = 2.0;
        sizes[i] = 15.5 + rand() * 8.5;
        colorMixes[i] = 0.55 + rand() * 0.45;
      } else if (roll > 0.62) {
        // Hollow ring node
        types[i] = 1.0;
        sizes[i] = 11.5 + rand() * 5.0;
        colorMixes[i] = 0.15 + rand() * 0.45;
      } else {
        // Fine network dot
        types[i] = 0.0;
        sizes[i] = 6.2 + rand() * 5.2;
        colorMixes[i] = rand() * 0.65;
      }

      phases[i] = rand() * Math.PI * 2;
    }

    // Build clean network connections between nearby nodes on the sphere
    const maxConnectDist = isCompactViewport || lowCores ? 0.56 : 0.5;
    const maxNeighborsPerNode = 5;
    const connectionCounts = new Uint8Array(nodeCount);
    const edgePairs: Array<[number, number, boolean]> = [];
    const seenEdges = new Set<number>();

    for (let i = 0; i < nodeCount; i++) {
      const candidates: Array<{ idx: number; dist: number }> = [];
      for (let j = i + 1; j < nodeCount; j++) {
        const dist = nodes[i].distanceTo(nodes[j]);
        if (dist <= maxConnectDist) {
          candidates.push({ idx: j, dist });
        }
      }
      candidates.sort((a, b) => a.dist - b.dist);

      for (let c = 0; c < candidates.length; c++) {
        const j = candidates[c].idx;
        if (
          connectionCounts[i] >= maxNeighborsPerNode ||
          connectionCounts[j] >= maxNeighborsPerNode
        ) {
          continue;
        }
        const key = i * nodeCount + j;
        if (seenEdges.has(key)) continue;
        seenEdges.add(key);
        connectionCounts[i]++;
        connectionCounts[j]++;
        const isDashed = rand() < 0.28;
        edgePairs.push([i, j, isDashed]);
      }
    }

    const linePositions = new Float32Array(edgePairs.length * 2 * 3);
    const lineEdgeT = new Float32Array(edgePairs.length * 2);
    const lineDashed = new Float32Array(edgePairs.length * 2);
    const linePhases = new Float32Array(edgePairs.length * 2);
    const lineColorMix = new Float32Array(edgePairs.length * 2);

    for (let e = 0; e < edgePairs.length; e++) {
      const [i, j, isDashed] = edgePairs[e];
      const a = nodes[i];
      const b = nodes[j];
      const vOffset = e * 2;
      const pOffset = vOffset * 3;

      linePositions[pOffset] = a.x;
      linePositions[pOffset + 1] = a.y;
      linePositions[pOffset + 2] = a.z;

      linePositions[pOffset + 3] = b.x;
      linePositions[pOffset + 4] = b.y;
      linePositions[pOffset + 5] = b.z;

      lineEdgeT[vOffset] = 0.0;
      lineEdgeT[vOffset + 1] = 1.0;

      const dashFlag = isDashed ? 1.0 : 0.0;
      lineDashed[vOffset] = dashFlag;
      lineDashed[vOffset + 1] = dashFlag;

      const phase = rand() * Math.PI * 2;
      linePhases[vOffset] = phase;
      linePhases[vOffset + 1] = phase;

      const cm = (colorMixes[i] + colorMixes[j]) * 0.5;
      lineColorMix[vOffset] = cm;
      lineColorMix[vOffset + 1] = cm;
    }

    const initialPalette = getPalette(isDarkRef.current);

    // 1. Network Lines Mesh
    const lineGeometry = new THREE.BufferGeometry();
    lineGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(linePositions, 3)
    );
    lineGeometry.setAttribute(
      "aEdgeT",
      new THREE.BufferAttribute(lineEdgeT, 1)
    );
    lineGeometry.setAttribute(
      "aDashed",
      new THREE.BufferAttribute(lineDashed, 1)
    );
    lineGeometry.setAttribute(
      "aPhase",
      new THREE.BufferAttribute(linePhases, 1)
    );
    lineGeometry.setAttribute(
      "aColorMix",
      new THREE.BufferAttribute(lineColorMix, 1)
    );

    const lineUniforms = {
      uTime: { value: 0 },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
      uColorNavy: { value: initialPalette.navy.clone() },
      uColorRoyal: { value: initialPalette.royal.clone() },
      uColorCyan: { value: initialPalette.cyan.clone() },
      uColorFar: { value: initialPalette.farTint.clone() },
      uLineAlpha: { value: initialPalette.lineBaseAlpha },
    };

    const lineMaterial = new THREE.ShaderMaterial({
      vertexShader: LINE_VERTEX_SHADER,
      fragmentShader: LINE_FRAGMENT_SHADER,
      uniforms: lineUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const lineSegments = new THREE.LineSegments(lineGeometry, lineMaterial);
    globeGroup.add(lineSegments);

    // 2. Network Nodes Mesh
    const nodeGeometry = new THREE.BufferGeometry();
    nodeGeometry.setAttribute(
      "position",
      new THREE.BufferAttribute(positions, 3)
    );
    nodeGeometry.setAttribute("aSize", new THREE.BufferAttribute(sizes, 1));
    nodeGeometry.setAttribute("aType", new THREE.BufferAttribute(types, 1));
    nodeGeometry.setAttribute("aPhase", new THREE.BufferAttribute(phases, 1));
    nodeGeometry.setAttribute(
      "aColorMix",
      new THREE.BufferAttribute(colorMixes, 1)
    );

    const nodeUniforms = {
      uTime: { value: 0 },
      uPixelRatio: { value: pixelRatio },
      uReducedMotion: { value: reducedMotion ? 1.0 : 0.0 },
      uColorNavy: { value: initialPalette.navy.clone() },
      uColorRoyal: { value: initialPalette.royal.clone() },
      uColorCyan: { value: initialPalette.cyan.clone() },
      uColorFar: { value: initialPalette.farTint.clone() },
      uRingFill: { value: initialPalette.ringFill.clone() },
      uNodeAlpha: { value: initialPalette.nodeBaseAlpha },
      uGlowBoost: { value: initialPalette.glowBoost },
    };

    const nodeMaterial = new THREE.ShaderMaterial({
      vertexShader: NODE_VERTEX_SHADER,
      fragmentShader: NODE_FRAGMENT_SHADER,
      uniforms: nodeUniforms,
      transparent: true,
      depthWrite: false,
      blending: THREE.NormalBlending,
    });

    const nodePoints = new THREE.Points(nodeGeometry, nodeMaterial);
    globeGroup.add(nodePoints);

    // 3. Subtle Fresnel Rim Sphere for clean 3D spherical contour
    const atmosphereGeometry = new THREE.SphereGeometry(radius * 1.015, 48, 48);
    const atmosphereUniforms = {
      uColor: { value: initialPalette.atmosphere.clone() },
      uOpacity: { value: isDarkRef.current ? 0.22 : 0.12 },
    };
    const atmosphereMaterial = new THREE.ShaderMaterial({
      vertexShader: ATMOSPHERE_VERTEX_SHADER,
      fragmentShader: ATMOSPHERE_FRAGMENT_SHADER,
      uniforms: atmosphereUniforms,
      transparent: true,
      depthWrite: false,
      side: THREE.FrontSide,
    });
    const atmosphereMesh = new THREE.Mesh(
      atmosphereGeometry,
      atmosphereMaterial
    );
    globeGroup.add(atmosphereMesh);

    uniformsRef.current = {
      nodeUniforms,
      lineUniforms,
      atmosphereUniforms,
    };

    // Resize handling
    const handleResize = () => {
      const width = container.clientWidth || 400;
      const height = container.clientHeight || 400;
      pixelRatio = getPixelRatio();
      renderer.setPixelRatio(pixelRatio);
      renderer.setSize(width, height, false);
      nodeUniforms.uPixelRatio.value = pixelRatio;
      camera.aspect = width / height;
      camera.updateProjectionMatrix();
      renderer.render(scene, camera);
    };

    handleResize();
    const resizeObserver = new ResizeObserver(handleResize);
    resizeObserver.observe(container);

    // Interactive Drag + Quaternion Inertia State
    const UP_AXIS = new THREE.Vector3(0, 1, 0);
    const RIGHT_AXIS = new THREE.Vector3(1, 0, 0);
    const deltaQuatY = new THREE.Quaternion();
    const deltaQuatX = new THREE.Quaternion();

    let dragging = false;
    let activePointerId: number | null = null;
    let prevX = 0;
    let prevY = 0;
    let lastMoveTime = 0;

    // Angular velocity (radians per second) for silky inertia after release
    let velocityY = 0;
    let velocityX = 0;

    const applyRotationDelta = (rotY: number, rotX: number) => {
      if (Math.abs(rotY) > 1e-6) {
        deltaQuatY.setFromAxisAngle(UP_AXIS, rotY);
        globeGroup.quaternion.premultiply(deltaQuatY);
      }
      if (Math.abs(rotX) > 1e-6) {
        deltaQuatX.setFromAxisAngle(RIGHT_AXIS, rotX);
        globeGroup.quaternion.premultiply(deltaQuatX);
      }
      globeGroup.quaternion.normalize();
    };

    const onPointerDown = (event: PointerEvent) => {
      if (event.pointerType === "mouse" && event.button !== 0) return;
      dragging = true;
      activePointerId = event.pointerId;
      prevX = event.clientX;
      prevY = event.clientY;
      lastMoveTime = performance.now();
      velocityX *= 0.2;
      velocityY *= 0.2;

      setIsDragging(true);
      setHasInteracted(true);
      try {
        canvas.setPointerCapture(event.pointerId);
      } catch {
        // Ignore capture errors on unsupported devices
      }
    };

    const onPointerMove = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== activePointerId) return;

      const now = performance.now();
      const dx = event.clientX - prevX;
      const dy = event.clientY - prevY;
      const dt = Math.max((now - lastMoveTime) / 1000, 0.004);

      prevX = event.clientX;
      prevY = event.clientY;
      lastMoveTime = now;

      const size = Math.max(container.clientWidth, 260);
      const sensitivity = (Math.PI * 1.45) / size;
      const rotY = dx * sensitivity;
      const rotX = dy * sensitivity;

      applyRotationDelta(rotY, rotX);

      // Exponential smoothing of release velocity for natural inertia
      const instVelY = THREE.MathUtils.clamp(rotY / dt, -7.5, 7.5);
      const instVelX = THREE.MathUtils.clamp(rotX / dt, -7.5, 7.5);
      velocityY = velocityY * 0.55 + instVelY * 0.45;
      velocityX = velocityX * 0.55 + instVelX * 0.45;

      if (reducedMotion) {
        renderer.render(scene, camera);
      }
    };

    const endDrag = (event: PointerEvent) => {
      if (!dragging || event.pointerId !== activePointerId) return;

      // If pointer stopped moving before release, soften release momentum
      const idleSinceMove = performance.now() - lastMoveTime;
      if (idleSinceMove > 70) {
        velocityX *= 0.25;
        velocityY *= 0.25;
      }

      dragging = false;
      activePointerId = null;
      setIsDragging(false);

      if (velocityX * velocityX + velocityY * velocityY > 0.0001) {
        startLoop();
      }

      try {
        if (canvas.hasPointerCapture(event.pointerId)) {
          canvas.releasePointerCapture(event.pointerId);
        }
      } catch {
        // Ignore capture release errors
      }
    };

    canvas.addEventListener("pointerdown", onPointerDown);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerup", endDrag);
    canvas.addEventListener("pointercancel", endDrag);

    // Visibility & Viewport Pausing
    let isTabVisible = document.visibilityState === "visible";
    let isInViewport = true;
    let rafId = 0;
    let lastFrameTime = performance.now();
    let elapsedTime = 0;

    const renderOnce = () => {
      renderer.render(scene, camera);
    };
    requestRenderRef.current = renderOnce;

    const animate = (now: number) => {
      rafId = 0;
      if (!isTabVisible || !isInViewport) return;

      const dt = Math.min((now - lastFrameTime) / 1000, 0.05);
      lastFrameTime = now;

      if (!reducedMotion) {
        elapsedTime += dt;
        nodeUniforms.uTime.value = elapsedTime;
        lineUniforms.uTime.value = elapsedTime;
      }

      if (!dragging) {
        const speedSq = velocityX * velocityX + velocityY * velocityY;
        if (speedSq > 0.00008) {
          applyRotationDelta(velocityY * dt, velocityX * dt);
          const damping = Math.pow(0.952, dt * 60);
          velocityX *= damping;
          velocityY *= damping;
        } else {
          velocityX = 0;
          velocityY = 0;
        }

        // Gentle idle auto-rotation when user isn't dragging and motion is allowed
        if (!reducedMotion) {
          const idleSpeedY = 0.14;
          const idleSpeedX = 0.018;
          // Blend smoothly so idle spin doesn't fight fast user inertia
          const inertiaFactor = Math.min(
            Math.sqrt(velocityX * velocityX + velocityY * velocityY) / 0.6,
            1
          );
          const blend = 1 - inertiaFactor * 0.7;
          applyRotationDelta(idleSpeedY * dt * blend, idleSpeedX * dt * blend);
        }
      }

      renderer.render(scene, camera);

      const hasMotionToContinue =
        !reducedMotion ||
        dragging ||
        velocityX * velocityX + velocityY * velocityY > 0.0001;

      if (hasMotionToContinue) {
        rafId = window.requestAnimationFrame(animate);
      }
    };

    const startLoop = () => {
      if (rafId !== 0 || !isTabVisible || !isInViewport) return;
      lastFrameTime = performance.now();
      rafId = window.requestAnimationFrame(animate);
    };

    const stopLoop = () => {
      if (rafId !== 0) {
        window.cancelAnimationFrame(rafId);
        rafId = 0;
      }
    };

    const handleVisibilityChange = () => {
      isTabVisible = document.visibilityState === "visible";
      if (isTabVisible && isInViewport) {
        startLoop();
      } else {
        stopLoop();
      }
    };

    const handleReducedMotionChange = (event: MediaQueryListEvent) => {
      reducedMotion = event.matches;
      nodeUniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
      lineUniforms.uReducedMotion.value = reducedMotion ? 1.0 : 0.0;
      if (!reducedMotion) {
        startLoop();
      } else {
        renderOnce();
      }
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    motionQuery.addEventListener("change", handleReducedMotionChange);

    const intersectionObserver = new IntersectionObserver(
      (entries) => {
        isInViewport = entries[0]?.isIntersecting ?? true;
        if (isInViewport && isTabVisible) {
          startLoop();
        } else {
          stopLoop();
        }
      },
      { threshold: 0.02 }
    );
    intersectionObserver.observe(container);

    // Kick off initial render & loop
    renderOnce();
    if (!reducedMotion) {
      startLoop();
    }

    return () => {
      stopLoop();
      requestRenderRef.current = null;
      uniformsRef.current = null;
      resizeObserver.disconnect();
      intersectionObserver.disconnect();
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      motionQuery.removeEventListener("change", handleReducedMotionChange);
      canvas.removeEventListener("pointerdown", onPointerDown);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerup", endDrag);
      canvas.removeEventListener("pointercancel", endDrag);

      lineGeometry.dispose();
      lineMaterial.dispose();
      nodeGeometry.dispose();
      nodeMaterial.dispose();
      atmosphereGeometry.dispose();
      atmosphereMaterial.dispose();
      renderer.dispose();

      if (canvas.parentNode === container) {
        container.removeChild(canvas);
      }
    };
  }, [webglSupported]);

  if (!webglSupported) {
    return (
      <div className="mx-auto flex aspect-square w-full max-w-[360px] items-center justify-center rounded-full border border-[#DCE6F9] bg-[#EEF4FF]/60 dark:border-[#1E335C] dark:bg-[#101F3F]/60 sm:max-w-[440px]">
        <div className="text-center text-sm font-medium text-[#64718A] dark:text-[#9FB0CF]">
          Interactive 3D Globe
        </div>
      </div>
    );
  }

  return (
    <div className="relative mx-auto flex w-full max-w-[340px] flex-col items-center justify-center sm:max-w-[430px] lg:max-w-[490px]">
      {/* Subtle radial aura behind transparent 3D globe */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-6 rounded-full bg-[radial-gradient(circle,rgba(40,91,199,0.12)_0%,rgba(14,165,233,0.06)_48%,transparent_72%)] dark:bg-[radial-gradient(circle,rgba(56,189,248,0.18)_0%,rgba(40,91,199,0.12)_48%,transparent_72%)]"
      />

      {/* Interactive circular WebGL viewport: touch-none keeps 360° touch drag silky while outer Hero margins scroll normally */}
      <div
        ref={containerRef}
        role="img"
        aria-label="Interactive 3D digital network globe. Drag with mouse or finger to rotate."
        className={`relative aspect-square w-full select-none rounded-full touch-none ${
          isDragging ? "cursor-grabbing" : "cursor-grab"
        }`}
      />

      {/* Subtle unobtrusive interactive cue */}
      <div
        className={`pointer-events-none mt-2 inline-flex items-center gap-1.5 rounded-full border border-[#DCE6F9]/80 bg-white/75 px-3 py-1 text-[11px] font-medium text-[#64718A] backdrop-blur-xs transition-opacity duration-500 dark:border-[#1E335C] dark:bg-[#101F3F]/75 dark:text-[#9FB0CF] ${
          hasInteracted ? "opacity-45" : "opacity-90"
        }`}
      >
        <Rotate3d
          size={13}
          className="text-[#285BC7] dark:text-[#6CA2FF]"
          aria-hidden="true"
        />
        <span>Drag to rotate 3D globe</span>
      </div>
    </div>
  );
}
