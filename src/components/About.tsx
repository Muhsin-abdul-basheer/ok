'use client';
import { motion, useInView } from 'framer-motion';
import { useRef, useEffect, useState } from 'react';

const Counter = ({ to, duration = 2 }: { to: number; duration?: number }) => {
    const [count, setCount] = useState(0);
    const ref = useRef(null);
    const isInView = useInView(ref, { once: true, margin: "-50px" });

    useEffect(() => {
        if (isInView) {
            let startTime: number;
            const step = (timestamp: number) => {
                if (!startTime) startTime = timestamp;
                const progress = Math.min((timestamp - startTime) / (duration * 1000), 1);
                // Exponential ease out
                const easeProgress = 1 - Math.pow(1 - progress, 3);
                setCount(Math.floor(easeProgress * to));
                if (progress < 1) {
                    window.requestAnimationFrame(step);
                }
            };
            window.requestAnimationFrame(step);
        }
    }, [isInView, to, duration]);

    return <span ref={ref}>{count}+</span>;
};

export default function About() {
    return (
        <section id="about" className="relative w-full py-32 px-8 lg:px-24 bg-black overflow-hidden z-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true, margin: "-100px" }}
                    transition={{ duration: 0.8 }}
                    className="mb-16"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-cyan-400 mb-4 tracking-tighter">
                        About Me.
                    </h2>
                    <div className="w-24 h-1 bg-gradient-to-r from-indigo-500 to-transparent rounded-full" />
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
                    {/* Left: Photo / Illustration */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.9 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="lg:col-span-5 relative group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600 to-purple-600 rounded-3xl transform rotate-3 scale-[1.02] opacity-50 group-hover:rotate-6 transition-transform duration-500 blur-xl"></div>
                        <div className="relative aspect-[4/5] rounded-3xl overflow-hidden bg-zinc-900 border border-white/10 z-10 flex items-center justify-center">
                            <img src="/IMG_4192.PNG" alt="Muhammed Muhsin Abdul Basheer" className="w-full h-full object-cover" />
                        </div>


                    </motion.div>

                    {/* Right: Text and Timeline */}
                    <div className="lg:col-span-7 flex flex-col justify-center">
                        <motion.p
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.8, delay: 0.2 }}
                            className="text-lg md:text-xl text-zinc-300 leading-relaxed font-light mb-12"
                        >
                            Motivated IT professional with a Computer Science background and hands-on experience in Software Development, System Administration, Database Management, and IT Support. I deliver reliable solutions and optimize technical operations for dynamic environments.
                        </motion.p>

                        <div className="grid grid-cols-2 md:grid-cols-3 gap-8 mb-16">
                            {[
                                { label: 'Projects Completed', value: 15 },
                                { label: 'Technologies Known', value: 20 },
                                { label: 'Tools & Platforms', value: 12 }
                            ].map((stat, i) => (
                                <motion.div
                                    key={stat.label}
                                    initial={{ opacity: 0, y: 20 }}
                                    whileInView={{ opacity: 1, y: 0 }}
                                    viewport={{ once: true }}
                                    transition={{ duration: 0.8, delay: 0.3 + (i * 0.1) }}
                                    className="flex flex-col"
                                >
                                    <span className="text-5xl font-black text-white mb-2 font-mono">
                                        <Counter to={stat.value} />
                                    </span>
                                    <span className="text-xs text-indigo-300 uppercase tracking-widest">{stat.label}</span>
                                </motion.div>
                            ))}
                        </div>

                        {/* Experience Timeline */}
                        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-white/20 before:to-transparent">

                            <motion.div
                                initial={{ opacity: 0, x: 20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-zinc-900 text-indigo-400 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 shadow-[0_0_15px_rgba(100,100,255,0.4)] z-10">
                                    PT
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                    <div className="flex flex-col mb-2">
                                        <span className="text-indigo-400 text-sm font-semibold tracking-wider">2024</span>
                                        <h4 className="text-xl font-bold text-white">Junior IT Administrator</h4>
                                        <span className="text-zinc-500 text-sm">Perfect Trading, UAE</span>
                                    </div>
                                    <p className="text-sm text-zinc-400 font-light">Managed infrastructure for 20+ users, ensuring 99% uptime. Supported hardware, configured networks, and resolved DB/network issues.</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, x: -20 }}
                                whileInView={{ opacity: 1, x: 0 }}
                                viewport={{ once: true }}
                                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
                            >
                                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-white/20 bg-zinc-900 text-teal-400 font-bold shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                                    CS
                                </div>
                                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl bg-white/5 border border-white/10 backdrop-blur-sm">
                                    <div className="flex flex-col mb-2">
                                        <span className="text-teal-400 text-sm font-semibold tracking-wider">2021 - 2025</span>
                                        <h4 className="text-xl font-bold text-white">BTech Computer Science</h4>
                                        <span className="text-zinc-500 text-sm">LBS College of Engineering</span>
                                    </div>
                                    <p className="text-sm text-zinc-400 font-light">Graduated with hands-on projects in Android, WebRTC, and Database Management.</p>
                                </div>
                            </motion.div>

                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
}
