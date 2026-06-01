"use client";

import { useRef, useMemo, useEffect, useState, useCallback } from "react";
import { Canvas, useFrame, useThree } from "@react-three/fiber";
import { Points, PointMaterial, MeshDistortMaterial, Float, Sparkles } from "@react-three/drei";
import * as THREE from "three";

/* ── Mouse tracking ── */
function useMousePosition() {
  const mouse = useRef({ x: 0, y: 0 });
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      mouse.current = {
        x: (e.clientX / window.innerWidth - 0.5) * 2,
        y: -(e.clientY / window.innerHeight - 0.5) * 2,
      };
    };
    window.addEventListener("mousemove", handler, { passive: true });
    return () => window.removeEventListener("mousemove", handler);
  }, []);
  return mouse;
}

/* ── Particle Galaxy ── */
function ParticleGalaxy() {
  const ref = useRef<THREE.Points>(null!);
  const COUNT = 5000;

  const [positions, colors] = useMemo(() => {
    const pos = new Float32Array(COUNT * 3);
    const col = new Float32Array(COUNT * 3);
    const c1 = new THREE.Color("#00d4ff");
    const c2 = new THREE.Color("#8b5cf6");
    for (let i = 0; i < COUNT; i++) {
      const radius = Math.random() * 16 + 2;
      const spinAngle = radius * 0.4;
      const branchAngle = ((i % 3) / 3) * Math.PI * 2;
      pos[i * 3] = Math.cos(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 1.5;
      pos[i * 3 + 1] = (Math.random() - 0.5) * 0.8;
      pos[i * 3 + 2] = Math.sin(branchAngle + spinAngle) * radius + (Math.random() - 0.5) * 1.5;
      const mixed = c1.clone().lerp(c2, i / COUNT);
      col[i * 3] = mixed.r;
      col[i * 3 + 1] = mixed.g;
      col[i * 3 + 2] = mixed.b;
    }
    return [pos, col];
  }, []);

  useFrame((_, delta) => {
    ref.current.rotation.y += delta * 0.03;
  });

  return (
    <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
      <PointMaterial
        transparent
        vertexColors
        size={0.07}
        sizeAttenuation
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </Points>
  );
}

/* ── Neural Network ── */
function NeuralNetwork() {
  const groupRef = useRef<THREE.Group>(null!);

  const { nodes, lineGeometries } = useMemo(() => {
    const NODE_COUNT = 28;
    const ns = Array.from({ length: NODE_COUNT }, () => ({
      position: new THREE.Vector3(
        (Math.random() - 0.5) * 14,
        (Math.random() - 0.5) * 8,
        (Math.random() - 0.5) * 5
      ),
      scale: 0.04 + Math.random() * 0.07,
      colorIdx: Math.floor(Math.random() * 3),
    }));

    const geoms: THREE.BufferGeometry[] = [];
    for (let i = 0; i < NODE_COUNT; i++) {
      for (let j = i + 1; j < NODE_COUNT; j++) {
        if (ns[i].position.distanceTo(ns[j].position) < 4.5) {
          const g = new THREE.BufferGeometry().setFromPoints([ns[i].position, ns[j].position]);
          geoms.push(g);
        }
      }
    }
    return { nodes: ns, lineGeometries: geoms };
  }, []);

  const colors = ["#00d4ff", "#8b5cf6", "#ff006e"];

  useFrame((state) => {
    groupRef.current.rotation.y = state.clock.elapsedTime * 0.04;
    groupRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.02) * 0.05;
  });

  return (
    <group ref={groupRef}>
      {nodes.map((node, i) => (
        <mesh key={i} position={node.position} scale={node.scale}>
          <sphereGeometry args={[1, 8, 8]} />
          <meshStandardMaterial
            color={colors[node.colorIdx]}
            emissive={colors[node.colorIdx]}
            emissiveIntensity={1.5}
            transparent
            opacity={0.9}
          />
        </mesh>
      ))}
      {lineGeometries.map((geo, i) => (
        <lineSegments key={`l${i}`} geometry={geo}>
          <lineBasicMaterial
            color="#00d4ff"
            transparent
            opacity={0.07}
            blending={THREE.AdditiveBlending}
          />
        </lineSegments>
      ))}
    </group>
  );
}

/* ── Energy Core ── */
function EnergyCore() {
  const meshRef = useRef<THREE.Mesh>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    meshRef.current.rotation.x = t * 0.15;
    meshRef.current.rotation.y = t * 0.2;
  });

  return (
    <Float speed={1.5} rotationIntensity={0.3} floatIntensity={0.5}>
      <group position={[0, 0, -2]}>
        <mesh ref={meshRef}>
          <sphereGeometry args={[2.2, 64, 64]} />
          <MeshDistortMaterial
            color="#0d0520"
            emissive="#8b5cf6"
            emissiveIntensity={0.5}
            distort={0.5}
            speed={2}
            roughness={0.1}
            metalness={0.8}
            transparent
            opacity={0.6}
          />
        </mesh>
        <mesh rotation={[0, 0, 0]}>
          <torusGeometry args={[2.9, 0.04, 8, 80]} />
          <meshStandardMaterial color="#00d4ff" emissive="#00d4ff" emissiveIntensity={2} transparent opacity={0.4} />
        </mesh>
        <mesh rotation={[Math.PI / 2, 0, 0]}>
          <torusGeometry args={[3.3, 0.02, 8, 80]} />
          <meshStandardMaterial color="#8b5cf6" emissive="#8b5cf6" emissiveIntensity={2} transparent opacity={0.3} />
        </mesh>
      </group>
    </Float>
  );
}

/* ── Floating Data Streams ── */
function DataStream({ index }: { index: number }) {
  const ref = useRef<THREE.Mesh>(null!);
  const angle = (index / 6) * Math.PI * 2;
  const radius = 6;
  const heightRatio = 0.8 + Math.random() * 0.6;

  useFrame((state) => {
    const t = state.clock.elapsedTime + index * 1.2;
    ref.current.position.x = Math.cos(angle + t * 0.15) * radius;
    ref.current.position.z = Math.sin(angle + t * 0.15) * radius;
    ref.current.position.y = Math.sin(t * 0.5) * 2;
    ref.current.rotation.z = t * 0.8;
  });

  return (
    <mesh ref={ref}>
      <boxGeometry args={[0.05, heightRatio, 0.05]} />
      <meshStandardMaterial
        color={index % 2 === 0 ? "#00d4ff" : "#8b5cf6"}
        emissive={index % 2 === 0 ? "#00d4ff" : "#8b5cf6"}
        emissiveIntensity={3}
        transparent
        opacity={0.7}
      />
    </mesh>
  );
}

/* ── Camera Controller ── */
function CameraController({ mouse }: { mouse: React.MutableRefObject<{ x: number; y: number }> }) {
  const { camera } = useThree();
  const targetX = useRef(0);
  const targetY = useRef(0);

  useFrame((_, delta) => {
    targetX.current += (mouse.current.x * 1.2 - targetX.current) * 2 * delta;
    targetY.current += (mouse.current.y * 0.6 - targetY.current) * 2 * delta;
    camera.position.x += (targetX.current - camera.position.x) * 3 * delta;
    camera.position.y += (targetY.current - camera.position.y) * 3 * delta;
    camera.lookAt(0, 0, 0);
  });

  return null;
}

/* ── Lights ── */
function SceneLights() {
  const spot1 = useRef<THREE.SpotLight>(null!);
  const spot2 = useRef<THREE.SpotLight>(null!);

  useFrame((state) => {
    const t = state.clock.elapsedTime;
    spot1.current.position.x = Math.sin(t * 0.3) * 8;
    spot1.current.position.z = Math.cos(t * 0.3) * 8;
    spot2.current.position.x = Math.cos(t * 0.2) * 10;
    spot2.current.position.z = Math.sin(t * 0.2) * 10;
  });

  return (
    <>
      <ambientLight intensity={0.05} color="#0a0a2e" />
      <spotLight ref={spot1} position={[5, 8, 5]} intensity={60} color="#00d4ff" angle={0.4} penumbra={1} distance={25} />
      <spotLight ref={spot2} position={[-5, -5, 8]} intensity={40} color="#8b5cf6" angle={0.5} penumbra={1} distance={20} />
      <pointLight position={[0, 0, 3]} intensity={8} color="#ff006e" distance={10} />
      <pointLight position={[0, -4, 0]} intensity={5} color="#8b5cf6" distance={12} />
    </>
  );
}

/* ── Inner Scene ── */
function Scene() {
  const mouse = useMousePosition();

  return (
    <>
      <CameraController mouse={mouse} />
      <SceneLights />
      <ParticleGalaxy />
      <NeuralNetwork />
      <EnergyCore />
      {Array.from({ length: 6 }, (_, i) => (
        <DataStream key={i} index={i} />
      ))}
      <Sparkles count={100} scale={[20, 10, 10]} size={1.2} speed={0.3} color="#00d4ff" opacity={0.4} />
    </>
  );
}

/* ── Export ── */
export default function WebGLScene() {
  return (
    <div className="fixed inset-0 z-0">
      <Canvas
        camera={{ position: [0, 0, 12], fov: 60, near: 0.1, far: 200 }}
        dpr={[1, 1.5]}
        gl={{
          antialias: true,
          alpha: true,
          toneMapping: THREE.ACESFilmicToneMapping,
          powerPreference: "high-performance",
        }}
      >
        <Scene />
      </Canvas>
    </div>
  );
}
