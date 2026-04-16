'use client';
import { motion } from 'framer-motion';
import { Download } from 'lucide-react';

export default function Resume() {
    return (
        <section id="resume" className="relative w-full py-32 px-8 lg:px-24 bg-zinc-950 overflow-hidden z-20">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

                {/* Left: Summary & Download */}
                <motion.div
                    initial={{ opacity: 0, x: -50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="lg:w-1/3 flex flex-col items-start"
                >
                    <h2 className="text-4xl md:text-5xl font-black text-white mb-6">
                        Resume &amp; <span className="text-transparent bg-clip-text bg-gradient-to-r from-teal-400 to-cyan-500">Education.</span>
                    </h2>
                    <p className="text-zinc-400 mb-10 leading-relaxed font-light">
                        Take a comprehensive look at my educational background, certifications, and complete professional journey.
                    </p>

                    <a
                        href="/Muhammedmuhsin_resume(1).pdf"
                        download
                        className="group relative px-8 py-4 rounded-full bg-white text-black font-bold uppercase tracking-widest overflow-hidden hover:scale-105 transition-transform flex items-center gap-3"
                    >
                        <Download size={20} className="relative z-10" />
                        <span className="relative z-10">Download CV</span>
                        <div className="absolute inset-0 bg-gradient-to-r from-teal-400 to-cyan-400 opacity-0 group-hover:opacity-100 transition-opacity duration-300"></div>
                        <div className="absolute inset-0 bg-transparent group-hover:text-white transition-colors z-0"></div>
                    </a>
                </motion.div>

                {/* Right: Education & Certs Timeline */}
                <div className="lg:w-2/3">
                    <div className="bg-black/50 border border-white/10 rounded-3xl p-8 md:p-12 backdrop-blur-md">

                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Education</h3>
                        <div className="space-y-8 mb-16 relative before:absolute before:inset-0 before:ml-2 before:h-full before:w-0.5 before:bg-white/10">

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="relative pl-8"
                            >
                                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-teal-400 ring-4 ring-black"></div>
                                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                                    <h4 className="text-xl font-bold text-white">BTech Computer Science &amp; Engineering</h4>
                                    <span className="text-teal-400 text-sm font-semibold tracking-wider mt-1 md:mt-0 shrink-0">Oct 2021 - Apr 2025</span>
                                </div>
                                <p className="text-zinc-400 font-light mb-1">LBS College of Engineering, Kasaragod</p>
                                <p className="text-zinc-500 text-sm">APJ Abdul Kalam Technological University &bull; MOFA Attested</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                className="relative pl-8"
                            >
                                <div className="absolute left-0 top-1.5 w-4 h-4 rounded-full bg-zinc-600 ring-4 ring-black"></div>
                                <div className="flex flex-col md:flex-row md:justify-between md:items-baseline mb-2">
                                    <h4 className="text-xl font-bold text-white">Higher Secondary - Biology Science</h4>
                                    <span className="text-zinc-500 text-sm font-semibold tracking-wider mt-1 md:mt-0 shrink-0">Jun 2019 - Mar 2021</span>
                                </div>
                                <p className="text-zinc-400 font-light">Durga Higher Secondary School, Kanhangad</p>
                            </motion.div>
                        </div>

                        <h3 className="text-2xl font-bold text-white mb-8 border-b border-white/10 pb-4">Certifications</h3>
                        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                className="bg-white/5 border border-white/10 p-6 rounded-2xl"
                            >
                                <div className="w-10 h-10 rounded-full bg-blue-500/20 text-blue-400 flex items-center justify-center font-bold mb-4">AZ</div>
                                <h5 className="text-lg font-bold text-white leading-tight mb-2">Microsoft Azure Fundamentals (AZ-900)</h5>
                                <p className="text-blue-400 text-sm font-semibold">In Progress (2026)</p>
                            </motion.div>

                            <motion.div
                                initial={{ opacity: 0, scale: 0.9 }}
                                whileInView={{ opacity: 1, scale: 1 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.1 }}
                                className="bg-white/5 border border-white/10 p-6 rounded-2xl"
                            >
                                <div className="w-10 h-10 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center font-bold mb-4">LI</div>
                                <h5 className="text-lg font-bold text-white leading-tight mb-2">Career Essentials in Data Analysis</h5>
                                <p className="text-emerald-400 text-sm font-semibold">LinkedIn &amp; Microsoft (2025)</p>
                            </motion.div>
                        </div>

                    </div>
                </div>

            </div>
        </section>
    );
}
