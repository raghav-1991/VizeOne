"use client";

import { useRef, useMemo } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Points, PointMaterial } from "@react-three/drei";
import * as THREE from "three";

function Particles({ count = 3000 }) {
  const ref = useRef<THREE.Points>(null);

  const positions = useMemo(() => {
    const positions = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      positions[i * 3] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 1] = (Math.random() - 0.5) * 20;
      positions[i * 3 + 2] = (Math.random() - 0.5) * 20;
    }
    return positions;
  }, [count]);

  useFrame((state, delta) => {
    if (ref.current) {
      ref.current.rotation.x -= delta * 0.02;
      ref.current.rotation.y -= delta * 0.03;
    }
  });

  return (
    <group rotation={[0, 0, Math.PI / 4]}>
      <Points ref={ref} positions={positions} stride={3} frustumCulled={false}>
        <PointMaterial
          transparent
          color="#818cf8"
          size={0.02}
          sizeAttenuation={true}
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </Points>
    </group>
  );
}

function FloatingOrbs() {
  const orb1 = useRef<THREE.Mesh>(null);
  const orb2 = useRef<THREE.Mesh>(null);
  const orb3 = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    const time = state.clock.elapsedTime;

    if (orb1.current) {
      orb1.current.position.x = Math.sin(time * 0.3) * 3;
      orb1.current.position.y = Math.cos(time * 0.4) * 2;
      orb1.current.position.z = Math.sin(time * 0.2) * 2;
    }

    if (orb2.current) {
      orb2.current.position.x = Math.cos(time * 0.4) * 4;
      orb2.current.position.y = Math.sin(time * 0.3) * 3;
      orb2.current.position.z = Math.cos(time * 0.35) * 2;
    }

    if (orb3.current) {
      orb3.current.position.x = Math.sin(time * 0.5) * 2;
      orb3.current.position.y = Math.cos(time * 0.45) * 4;
      orb3.current.position.z = Math.sin(time * 0.4) * 3;
    }
  });

  return (
    <>
      <mesh ref={orb1} position={[3, 2, -2]}>
        <sphereGeometry args={[0.5, 32, 32]} />
        <meshBasicMaterial color="#6366f1" transparent opacity={0.3} />
      </mesh>
      <mesh ref={orb2} position={[-4, -2, -3]}>
        <sphereGeometry args={[0.7, 32, 32]} />
        <meshBasicMaterial color="#a855f7" transparent opacity={0.25} />
      </mesh>
      <mesh ref={orb3} position={[2, -3, -1]}>
        <sphereGeometry args={[0.4, 32, 32]} />
        <meshBasicMaterial color="#22d3ee" transparent opacity={0.3} />
      </mesh>
    </>
  );
}

function ConnectionLines({ count = 50 }) {
  const linesRef = useRef<THREE.Group>(null);

  const lines = useMemo(() => {
    const lineData = [];
    for (let i = 0; i < count; i++) {
      const start = new THREE.Vector3(
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 15,
        (Math.random() - 0.5) * 10
      );
      const end = new THREE.Vector3(
        start.x + (Math.random() - 0.5) * 3,
        start.y + (Math.random() - 0.5) * 3,
        start.z + (Math.random() - 0.5) * 3
      );
      lineData.push({ start, end, speed: Math.random() * 0.5 + 0.2 });
    }
    return lineData;
  }, [count]);

  useFrame((state) => {
    if (linesRef.current) {
      linesRef.current.rotation.y = state.clock.elapsedTime * 0.02;
    }
  });

  return (
    <group ref={linesRef}>
      {lines.map((line, i) => {
        const positions = new Float32Array([
          line.start.x, line.start.y, line.start.z,
          line.end.x, line.end.y, line.end.z,
        ]);
        const geometry = new THREE.BufferGeometry();
        geometry.setAttribute('position', new THREE.BufferAttribute(positions, 3));

        return (
          <primitive key={i} object={new THREE.Line(
            geometry,
            new THREE.LineBasicMaterial({ color: "#6366f1", transparent: true, opacity: 0.1 })
          )} />
        );
      })}
    </group>
  );
}

export function ParticleField() {
  return (
    <div className="absolute inset-0 -z-10">
      <Canvas
        camera={{ position: [0, 0, 8], fov: 60 }}
        gl={{ antialias: true, alpha: true }}
        style={{ background: "transparent" }}
      >
        <ambientLight intensity={0.5} />
        <Particles />
        <FloatingOrbs />
        <ConnectionLines />
      </Canvas>
    </div>
  );
}
