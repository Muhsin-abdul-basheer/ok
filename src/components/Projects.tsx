'use client';
import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import { ExternalLink, X, Globe } from 'lucide-react';

const projectsData = [
    {
        id: 1,
        title: 'Lost & Found Intelligent Platform',
        category: 'Android App',
        description: 'Developed Android application using Java and Android Studio for reporting and locating lost items. Features include Firebase Authentication, secure login, real-time Firestore database synchronization, image upload, and location-based discovery.',
        tech: ['Java', 'Android Studio', 'Firebase', 'Firestore'],
        live: '#',
        github: 'https://github.com/Muhsin-abdul-basheer/Lost-and-Found',
        image: '/Lost.png'
    },
    {
        id: 2,
        title: 'VideoCollab Tool',
        category: 'Web App',
        description: 'Developed a web-based collaboration tool enabling real-time drawing during video calls. Implemented WebRTC for low-latency peer-to-peer video communication and integrated JavaScript-based hand gesture detection to synchronize a shared canvas.',
        tech: ['WebRTC', 'JavaScript', 'HTML5', 'CSS3'],
        live: '#',
        github: 'https://github.com/Muhsin-abdul-basheer/VideoCollab',
        image: '/video.png'
    },
    {
        id: 3,
        title: 'Tournament Management System',
        category: 'Full Stack',
        description: 'Built a web application for managing football tournaments. Designed relational database schema with teams, players, matches, and statistics. Implemented automated fixture generation, rankings, and top scorer tracking.',
        tech: ['HTML', 'CSS', 'MySQL', 'PHP'],
        live: '#',
        github: 'https://github.com/Muhsin-abdul-basheer/TournamentManager',
        image: '/tournament.jpeg'
    }
];

export default function Projects() {
    const [selectedId, setSelectedId] = useState<number | null>(null);
    const selectedProject = projectsData.find(p => p.id === selectedId);

    return (
        <section id="projects" className="relative w-full py-32 px-8 lg:px-24 bg-black overflow-hidden z-20">
            <div className="max-w-7xl mx-auto">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-16 text-center"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter mb-4">
                        Showcase <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 to-purple-500">Projects.</span>
                    </h2>
                    <p className="text-zinc-400 max-w-2xl mx-auto">Hover to explore. Click to view detailed information, live demos, and source code.</p>
                </motion.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {projectsData.map((project, i) => (
                        <motion.div
                            layoutId={`card-container-${project.id}`}
                            key={project.id}
                            onClick={() => setSelectedId(project.id)}
                            whileHover={{ y: -10, rotateX: 5, rotateY: 5 }}
                            initial={{ opacity: 0, y: 50 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ duration: 0.5, delay: i * 0.1 }}
                            className="bg-white/5 border border-white/10 rounded-3xl overflow-hidden cursor-pointer group shadow-2xl relative preserve-3d"
                        >
                            <div className="h-48 bg-zinc-900 border-b border-white/10 relative overflow-hidden flex items-center justify-center">
                                <img src={project.image} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10" />
                            </div>
                            <div className="p-8 relative z-20">
                                <motion.p layoutId={`category-${project.id}`} className="text-xs text-indigo-400 mb-2 font-bold uppercase tracking-widest">{project.category}</motion.p>
                                <motion.h3 layoutId={`title-${project.id}`} className="text-2xl font-bold text-white mb-4 leading-tight">{project.title}</motion.h3>
                                <div className="flex flex-wrap gap-2">
                                    {project.tech.slice(0, 3).map(tech => (
                                        <span key={tech} className="text-xs px-2 py-1 rounded bg-white/10 text-zinc-300">{tech}</span>
                                    ))}
                                    {project.tech.length > 3 && <span className="text-xs px-2 py-1 rounded bg-white/10 text-zinc-300">+{project.tech.length - 3}</span>}
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>

            <AnimatePresence>
                {selectedId && selectedProject && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm pointer-events-auto"
                        onClick={() => setSelectedId(null)}
                    >
                        <motion.div
                            layoutId={`card-container-${selectedProject.id}`}
                            className="w-full max-w-3xl bg-zinc-950 border border-white/10 rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(100,100,255,0.2)]"
                            onClick={(e) => e.stopPropagation()}
                        >
                            <div className="h-64 bg-zinc-900 relative">
                                <div className="absolute top-4 right-4 z-10">
                                    <button onClick={() => setSelectedId(null)} className="p-2 bg-black/50 hover:bg-black text-white rounded-full transition-colors">
                                        <X size={20} />
                                    </button>
                                </div>
                                <div className="absolute inset-0 flex items-center justify-center">
                                    <img src={selectedProject.image} alt={selectedProject.title} className="w-full h-full object-cover" />
                                </div>
                            </div>

                            <div className="p-8 md:p-12">
                                <motion.p layoutId={`category-${selectedProject.id}`} className="text-sm text-indigo-400 mb-2 font-bold uppercase tracking-widest">{selectedProject.category}</motion.p>
                                <motion.h2 layoutId={`title-${selectedProject.id}`} className="text-3xl md:text-4xl font-bold text-white mb-6">{selectedProject.title}</motion.h2>

                                <p className="text-zinc-300 font-light leading-relaxed mb-8 text-lg">
                                    {selectedProject.description}
                                </p>

                                <div className="flex flex-wrap gap-2 mb-10">
                                    {selectedProject.tech.map(tech => (
                                        <span key={tech} className="text-sm px-3 py-1 rounded-full bg-white/5 border border-white/10 text-zinc-300">{tech}</span>
                                    ))}
                                </div>

                                <div className="flex flex-col sm:flex-row gap-4">
                                    <a href={selectedProject.live} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-full font-semibold transition-colors text-sm md:text-base">
                                        <ExternalLink size={18} /> Live Demo
                                    </a>
                                    <a href={selectedProject.github} target="_blank" rel="noreferrer" className="flex items-center justify-center gap-2 px-6 py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-full font-semibold transition-colors text-sm md:text-base">
                                        <Globe size={18} /> Source Code
                                    </a>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>
        </section>
    );
}
