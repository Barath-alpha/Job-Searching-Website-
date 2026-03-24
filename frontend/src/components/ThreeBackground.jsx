import React, { useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { Stars } from '@react-three/drei';

function RotatingStars() {
  const group = useRef();
  useFrame(() => {
    group.current.rotation.y += 0.0005;
    group.current.rotation.x += 0.0002;
  });
  return (
    <group ref={group}>
      <Stars radius={100} depth={50} count={5000} factor={4} saturation={0} fade speed={1} />
    </group>
  );
}

const ThreeBackground = () => {
  return (
    <div className="fixed inset-0 z-[-1] pointer-events-none">
      <Canvas camera={{ position: [0, 0, 1] }}>
        <color attach="background" args={['#0f172a']} />
        <ambientLight intensity={0.5} />
        <RotatingStars />
      </Canvas>
    </div>
  );
};

export default ThreeBackground;
