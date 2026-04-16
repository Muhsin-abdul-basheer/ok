'use client';
import { Canvas, useFrame } from '@react-three/fiber';
import { Float, Sparkles, Environment, OrbitControls, Html } from '@react-three/drei';
import { Suspense, useRef, useState, useEffect } from 'react';
import * as THREE from 'three';
import { ArrowRight, Download, Mail } from 'lucide-react';
import { motion } from 'framer-motion';

function OrbitingIcons() {
    const groupRef = useRef<THREE.Group>(null);
    const icons = ['HTML', 'CSS', 'JS', 'PYTHON', 'NODE'];

    useFrame((state) => {
        if (groupRef.current) {
            groupRef.current.rotation.y = state.clock.elapsedTime * 0.3;
        }
    });

    return (
        <group ref={groupRef}>
            {icons.map((icon, i) => {
                const radius = 3.5;
                const angle = (i / icons.length) * Math.PI * 2;
                const x = Math.cos(angle) * radius;
                const z = Math.sin(angle) * radius;

                return (
                    <group key={icon} position={[x, 0, z]}>
                        <Html center transform sprite>
                            <div className="bg-white/10 backdrop-blur-md border border-white/20 px-3 py-1 rounded-full text-xs font-bold text-white shadow-[0_0_15px_rgba(120,120,255,0.4)]">
                                {icon}
                            </div>
                        </Html>
                    </group>
                );
            })}
        </group>
    );
}

function PhotoFrame() {
    // A glowing 3D frame that will eventually hold a texture/image
    return (
        <Float speed={2} rotationIntensity={0.5} floatIntensity={1}>
            <mesh position={[0, 0.5, 0]}>
                <boxGeometry args={[3, 4, 0.2]} />
                <meshStandardMaterial color="#2d2d4d" metalness={0.8} roughness={0.2} />

                <Html position={[0, 0, 0.11]} transform center zIndexRange={[100, 0]}>
                    {/* Placeholder for uploaded photo */}
                    <div className="w-[300px] h-[400px] bg-gradient-to-br from-indigo-500/50 to-purple-800/50 flex items-center justify-center rounded-xl border border-white/20 shadow-[0_0_30px_rgba(100,100,255,0.3)]">
                        <span className="text-white font-medium tracking-widest text-sm opacity-50">YOUR PHOTO</span>
                    </div>
                </Html>
            </mesh>
        </Float>
    );
}

const TypewriterText = () => {
    const titles = ["Software Developer", "IT Support Specialist", "System Administrator"];
    const [index, setIndex] = useState(0);

    useEffect(() => {
        const intervalId = setInterval(() => {
            setIndex((prevIndex) => (prevIndex + 1) % titles.length);
        }, 3000);
        return () => clearInterval(intervalId);
    }, []);

    return (
        <p className="text-xl md:text-3xl text-zinc-300 font-light mt-4 h-10 animate-pulse">
            {titles[index]}
        </p>
    );
};

export default function Hero() {
    return (
        <section className="relative w-full h-screen bg-black overflow-hidden z-20">
            {/* 3D Background & Elements */}
            <div className="absolute inset-0 z-0">
                <Canvas camera={{ position: [0, 0, 8], fov: 50 }}>
                    <Suspense fallback={null}>
                        <ambientLight intensity={0.5} />
                        <directionalLight position={[10, 10, 10]} intensity={2} color="#a78bfa" />
                        <directionalLight position={[-10, -10, 5]} intensity={1} color="#38bdf8" />
                        <Sparkles count={200} scale={15} size={2} speed={0.4} color="#a78bfa" />

                        <PhotoFrame />
                        <OrbitingIcons />

                        <Environment preset="city" />
                    </Suspense>
                </Canvas>
            </div>

            {/* Foreground UI overlay */}
            <div className="absolute inset-0 z-10 flex flex-col justify-end lg:justify-center items-center lg:items-start p-8 lg:p-24 pb-32 pointer-events-none">

                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="pointer-events-auto text-center lg:text-left backdrop-blur-sm bg-black/20 p-8 rounded-3xl border border-white/5"
                >
                    <div className="inline-block px-4 py-1 mb-6 rounded-full border border-indigo-500/30 bg-indigo-500/10 text-indigo-300 text-xs font-semibold tracking-widest uppercase mb-4">
                        Available for new opportunities
                    </div>

                    <h1 className="text-5xl md:text-7xl lg:text-8xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-indigo-200 to-purple-400 tracking-tighter drop-shadow-2xl">
                        Muhammed <br />
                        Muhsin
                    </h1>

                    <TypewriterText />

                    <div className="flex flex-wrap gap-4 mt-10 justify-center lg:justify-start">
                        <a href="#projects" className="flex items-center gap-2 bg-indigo-600 hover:bg-indigo-500 text-white px-8 py-4 rounded-full font-semibold transition-all">
                            View Projects <ArrowRight size={18} />
                        </a>

                        <a href="/Muhammedmuhsin_resume(1).pdf" download className="flex items-center gap-2 bg-white/5 border border-white/10 hover:bg-white/10 text-white px-8 py-4 rounded-full font-semibold transition-all">
                            Download Resume <Download size={18} />
                        </a>

                        <a href="#contact" className="flex items-center gap-2 bg-transparent hover:text-indigo-400 text-white px-8 py-4 rounded-full font-semibold transition-all">
                            Contact Me <Mail size={18} />
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Soft gradient bottom overlay for transition */}
            <div className="absolute bottom-0 left-0 w-full h-32 bg-gradient-to-t from-black to-transparent z-10 pointer-events-none" />
        </section>
    );
}
