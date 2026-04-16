'use client';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { Mail, CheckCircle2, RotateCw, Globe, Link } from 'lucide-react';

export default function Contact() {
    const [formState, setFormState] = useState<'idle' | 'submitting' | 'success'>('idle');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setFormState('submitting');
        setTimeout(() => {
            setFormState('success');
            setTimeout(() => setFormState('idle'), 3000);
        }, 1500);
    };

    return (
        <section id="contact" className="relative w-full py-32 px-8 lg:px-24 bg-black overflow-hidden z-20 border-t border-white/5">
            <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">

                {/* Left: Info */}
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="lg:w-1/2 flex flex-col"
                >
                    <h2 className="text-5xl md:text-7xl font-black text-white mb-6 tracking-tighter">
                        Let's <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-indigo-500">Connect.</span>
                    </h2>
                    <p className="text-xl text-zinc-400 font-light mb-10 max-w-md leading-relaxed">
                        I'm currently looking for new opportunities in Dubai, UAE and open to relocation. Let's build something extraordinary together.
                    </p>

                    <div className="flex flex-col gap-6 mb-12">
                        <a href="mailto:musibasheer142@gmail.com" className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-indigo-500 transition-colors">
                                <Mail size={20} />
                            </div>
                            <span className="text-lg">musibasheer142@gmail.com</span>
                        </a>

                        <a href="https://www.linkedin.com/in/muhammed-muhsin-38b528313/" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-[#0077b5] transition-colors">
                                <Link size={20} />
                            </div>
                            <span className="text-lg">LinkedIn Profile</span>
                        </a>

                        <a href="https://github.com/Muhsin-abdul-basheer" target="_blank" rel="noreferrer" className="flex items-center gap-4 text-zinc-300 hover:text-white transition-colors group">
                            <div className="w-12 h-12 rounded-full bg-white/5 border border-white/10 flex items-center justify-center group-hover:bg-white group-hover:text-black transition-colors">
                                <Globe size={20} />
                            </div>
                            <span className="text-lg">GitHub Profile</span>
                        </a>
                    </div>
                </motion.div>

                {/* Right: Form */}
                <motion.div
                    initial={{ opacity: 0, x: 50 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="lg:w-1/2 relative"
                >
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/20 to-purple-500/10 blur-[80px] rounded-full z-0" />

                    <div className="relative z-10 bg-zinc-900 border border-white/10 rounded-3xl p-8 backdrop-blur-xl">
                        {formState === 'success' ? (
                            <motion.div
                                initial={{ opacity: 0, scale: 0.8 }}
                                animate={{ opacity: 1, scale: 1 }}
                                className="h-[400px] flex flex-col items-center justify-center text-center"
                            >
                                <div className="w-20 h-20 rounded-full bg-emerald-500/20 text-emerald-400 flex items-center justify-center mb-6">
                                    <CheckCircle2 size={40} />
                                </div>
                                <h3 className="text-3xl font-bold text-white mb-2">Message Sent!</h3>
                                <p className="text-zinc-400">Thank you for reaching out. I'll get back to you shortly.</p>
                            </motion.div>
                        ) : (
                            <form onSubmit={handleSubmit} className="flex flex-col gap-6">
                                <div>
                                    <label className="block text-sm text-zinc-400 tracking-widest uppercase mb-2">Your Name</label>
                                    <input required type="text" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="John Doe" />
                                </div>
                                <div>
                                    <label className="block text-sm text-zinc-400 tracking-widest uppercase mb-2">Email Address</label>
                                    <input required type="email" className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors" placeholder="john@example.com" />
                                </div>
                                <div>
                                    <label className="block text-sm text-zinc-400 tracking-widest uppercase mb-2">Message</label>
                                    <textarea required rows={4} className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-4 text-white focus:outline-none focus:border-indigo-500 transition-colors resize-none" placeholder="Let's build something..."></textarea>
                                </div>
                                <button
                                    disabled={formState === 'submitting'}
                                    type="submit"
                                    className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold uppercase tracking-widest py-5 rounded-xl transition-colors flex items-center justify-center"
                                >
                                    {formState === 'submitting' ? <RotateCw className="animate-spin" size={24} /> : 'Send Message'}
                                </button>
                            </form>
                        )}
                    </div>
                </motion.div>

            </div>
        </section>
    );
}
