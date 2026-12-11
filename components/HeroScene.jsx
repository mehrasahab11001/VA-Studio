"use client";

import { Component, useMemo, useRef } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Environment, Lightformer, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

// Builds a slanted bar, the building block of the V and A letterforms
function bar(x1, y1, x2, y2, w) {
  const s = new THREE.Shape();
  s.moveTo(x1, y1);
  s.lineTo(x1 + w, y1);
  s.lineTo(x2 + w, y2);
  s.lineTo(x2, y2);
  s.closePath();
  return s;
}

const EXTRUDE = {
  depth: 0.5,
  bevelEnabled: true,
  bevelThickness: 0.09,
  bevelSize: 0.09,
  bevelSegments: 8,
  curveSegments: 8,
};

function Monogram() {
  const group = useRef();
  const { viewport, pointer } = useThree();

  const geo = useMemo(
    () => ({
      v1: new THREE.ExtrudeGeometry(bar(-2.6, 1.2, -1.45, -1.2, 0.78), EXTRUDE),
      v2: new THREE.ExtrudeGeometry(bar(-1.45, -1.2, -0.3, 1.2, 0.78), EXTRUDE),
      a1: new THREE.ExtrudeGeometry(bar(0.35, -1.2, 1.5, 1.2, 0.78), EXTRUDE),
      a2: new THREE.ExtrudeGeometry(bar(1.5, 1.2, 2.65, -1.2, 0.78), EXTRUDE),
      swoosh: new THREE.TubeGeometry(
        new THREE.CatmullRomCurve3([
          new THREE.Vector3(-2.7, -0.55, 0.75),
          new THREE.Vector3(-1.2, -0.95, 0.85),
          new THREE.Vector3(0.4, -0.2, 0.9),
          new THREE.Vector3(1.8, 0.55, 0.85),
          new THREE.Vector3(3.5, 0.75, 0.7),
        ]),
        140, 0.085, 16, false
      ),
    }),
    []
  );

  const t = useRef(0);
  useFrame((_, dt) => {
    const g = group.current;
    if (!g) return;
    t.current += dt;
    // Intro: scale up with a little overshoot
    const k = Math.min(1, t.current / 1.6);
    const intro = 1 - Math.pow(1 - k, 4);
    const base = Math.min(1, viewport.width / 7.6);
    g.scale.setScalar(base * intro);
    // Pointer + scroll driven rotation
    const scroll = typeof window !== "undefined" ? window.scrollY : 0;
    const ty = pointer.x * 0.5 + scroll * 0.0016 - 0.25;
    const tx = -pointer.y * 0.28 + scroll * 0.0004;
    g.rotation.y += (ty - g.rotation.y) * 0.06;
    g.rotation.x += (tx - g.rotation.x) * 0.06;
    g.position.y = -scroll * 0.0012;
  });

  return (
    <group ref={group} position={[-0.3, 0, 0]}>
      <mesh geometry={geo.v1}>
        <meshPhysicalMaterial color="#0a6cff" metalness={0.55} roughness={0.16} clearcoat={1} clearcoatRoughness={0.08} />
      </mesh>
      <mesh geometry={geo.v2}>
        <meshPhysicalMaterial color="#0a1a5c" metalness={0.6} roughness={0.22} clearcoat={1} />
      </mesh>
      <mesh geometry={geo.a1}>
        <meshPhysicalMaterial color="#0a1a5c" metalness={0.6} roughness={0.22} clearcoat={1} />
      </mesh>
      <mesh geometry={geo.a2}>
        <meshPhysicalMaterial color="#0a8bff" metalness={0.5} roughness={0.14} clearcoat={1} clearcoatRoughness={0.05} />
      </mesh>
      <mesh geometry={geo.swoosh}>
        <meshStandardMaterial color="#8fe6ff" emissive="#2bc0ff" emissiveIntensity={1.6} roughness={0.2} />
      </mesh>
    </group>
  );
}

function Orbs() {
  const items = useMemo(
    () => [
      { p: [-3.6, 1.8, -1], s: 0.22, g: "ico" },
      { p: [3.8, 1.5, -0.5], s: 0.3, g: "oct" },
      { p: [-3.2, -1.9, 0.5], s: 0.26, g: "oct" },
      { p: [3.4, -1.7, 0.2], s: 0.2, g: "ico" },
      { p: [0.4, 2.3, -1.5], s: 0.16, g: "ico" },
    ],
    []
  );
  return items.map((o, i) => (
    <Float key={i} speed={1.4 + i * 0.3} rotationIntensity={1.4} floatIntensity={1.6}>
      <mesh position={o.p} scale={o.s}>
        {o.g === "ico" ? <icosahedronGeometry args={[1, 0]} /> : <octahedronGeometry args={[1, 0]} />}
        <meshPhysicalMaterial color="#1c7dff" metalness={0.7} roughness={0.12} clearcoat={1} />
      </mesh>
    </Float>
  ));
}

// If WebGL is unavailable the page keeps working without the scene
class Safe extends Component {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? null : this.props.children; }
}

export default function HeroScene() {
  return (
    <Safe>
      <Canvas
        camera={{ position: [0, 0, 8.5], fov: 35 }}
        dpr={[1, 1.75]}
        gl={{ antialias: true, alpha: true }}
      >
        <ambientLight intensity={0.35} />
        <directionalLight position={[4, 5, 6]} intensity={2.2} color="#bfe6ff" />
        <pointLight position={[-4, -2, 4]} intensity={40} color="#2bc0ff" />
        <Monogram />
        <Orbs />
        <Sparkles count={65} scale={[11, 6, 4]} size={3.2} speed={0.4} color="#0a7bff" opacity={0.45} />
        <Environment resolution={256}>
          <group rotation={[-Math.PI / 3, 0, 1]}>
            <Lightformer form="rect" intensity={4} position={[0, 5, -9]} scale={[10, 10, 1]} color="#6fd0ff" />
            <Lightformer form="circle" intensity={2.5} position={[-5, 1, -1]} scale={2.5} color="#0a7bff" />
            <Lightformer form="ring" intensity={3} position={[10, 5, 2]} scale={8} color="#ffffff" />
            <Lightformer form="rect" intensity={2} position={[0, -6, 3]} scale={[12, 3, 1]} color="#2bc0ff" />
          </group>
        </Environment>
      </Canvas>
    </Safe>
  );
}
