'use client';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useRef } from 'react';

export default function Overlay() {
    const ref = useRef<HTMLDivElement>(null);

    // Since Overlay sits inside a relative h-[500vh] element mapped exactly alike ScrollyCanvas,
    // we can just use the scroll progress of itself.
    const { scrollYProgress } = useScroll({
        target: ref,
        offset: ['start start', 'end end'],
    });

    // Section 1: 0% to 20%
    const op1 = useTransform(scrollYProgress, [0, 0.1, 0.2], [1, 1, 0]);
    const y1 = useTransform(scrollYProgress, [0, 0.2], [0, -50]);
    const scale1 = useTransform(scrollYProgress, [0, 0.2], [1, 0.95]);

    // Section 2: 25% to 50%
    const op2 = useTransform(scrollYProgress, [0.25, 0.35, 0.5], [0, 1, 0]);
    const x2 = useTransform(scrollYProgress, [0.25, 0.35, 0.5], [-50, 0, 50]);

    // Section 3: 55% to 80%
    const op3 = useTransform(scrollYProgress, [0.55, 0.65, 0.8], [0, 1, 0]);
    const x3 = useTransform(scrollYProgress, [0.55, 0.65, 0.8], [50, 0, -50]);

    return (
        <div ref={ref} className="absolute top-0 left-0 w-full h-full pointer-events-none">
            <div className="sticky top-0 h-screen w-full flex items-center justify-center p-8 lg:p-24 overflow-hidden z-20">

                {/* CENTER */}
                <motion.div style={{ opacity: op1, y: y1, scale: scale1 }} className="absolute flex flex-col items-center text-center">
                    <h1 className="text-4xl md:text-8xl font-extrabold tracking-tighter text-white drop-shadow-2xl">
                        Muhammed Muhsin<br />Abdul Basheer
                    </h1>
                    <p className="mt-8 text-xs md:text-lg font-light text-zinc-300 uppercase tracking-widest">
                        IT Support · System Administration · Software Development
                    </p>
                </motion.div>

                {/* LEFT */}
                <motion.div style={{ opacity: op2, x: x2 }} className="absolute left-8 md:left-24 max-w-3xl">
                    <h2 className="text-4xl md:text-7xl font-bold leading-tight text-white drop-shadow-xl">
                        Technology Specialist <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-br from-indigo-400 via-purple-400 to-pink-500">
                        Development & IT Operations<br />
                        </span>
                    </h2>
                </motion.div>

                {/* RIGHT */}
                <motion.div style={{ opacity: op3, x: x3 }} className="absolute right-8 md:right-24 max-w-3xl text-right">
                    <h2 className="text-4xl md:text-7xl font-bold leading-tight text-white drop-shadow-xl">
                        Bridging <br />
                        <span className="text-transparent bg-clip-text bg-gradient-to-bl from-teal-300 via-emerald-400 to-cyan-500">
                            software and <br />systems.
                        </span>
                    </h2>
                </motion.div>

            </div>
        </div>
    );
}
