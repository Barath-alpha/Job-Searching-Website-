import React, { useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text } from '@react-three/drei';

function Bar({ position, height, color, label }) {
  const mesh = useRef();
  const [hovered, setHover] = useState(false);

  useFrame(() => {
    if (hovered) {
      mesh.current.scale.y = Math.min(mesh.current.scale.y + 0.1, 1.1);
      mesh.current.material.emissiveIntensity = 0.5;
    } else {
      mesh.current.scale.y = Math.max(mesh.current.scale.y - 0.1, 1);
      mesh.current.material.emissiveIntensity = 0;
    }
  });

  return (
    <group position={position}>
      <mesh 
        ref={mesh} 
        position={[0, height / 2, 0]} 
        onPointerOver={() => setHover(true)} 
        onPointerOut={() => setHover(false)}
      >
        <boxGeometry args={[0.8, height, 0.8]} />
        <meshStandardMaterial color={hovered ? '#ffffff' : color} emissive={color} emissiveIntensity={0} />
      </mesh>
      <Text
        position={[0, -0.5, 0]}
        fontSize={0.3}
        color="white"
        anchorX="center"
        anchorY="middle"
      >
        {label}
      </Text>
    </group>
  );
}

const ThreeChart = () => {
  // Mock data for weekly applications
  const data = [
    { label: 'Mon', value: 2 },
    { label: 'Tue', value: 5 },
    { label: 'Wed', value: 3 },
    { label: 'Thu', value: 8 },
    { label: 'Fri', value: 4 },
  ];

  return (
    <div className="w-full h-64 rounded-2xl overflow-hidden glass border border-slate-700/50">
      <Canvas camera={{ position: [0, 4, 8], fov: 50 }}>
        <ambientLight intensity={0.5} />
        <pointLight position={[10, 10, 10]} intensity={1} />
        <group position={[-2, -1, 0]}>
          {data.map((d, i) => (
            <Bar 
              key={d.label} 
              position={[i * 1.2, 0, 0]} 
              height={d.value / 2} 
              color={i % 2 === 0 ? '#06b6d4' : '#a855f7'} // alternating cyan and purple
              label={d.label} 
            />
          ))}
        </group>
        <OrbitControls enableZoom={false} enablePan={false} maxPolarAngle={Math.PI / 2} minPolarAngle={Math.PI / 3} />
      </Canvas>
    </div>
  );
};

export default ThreeChart;
