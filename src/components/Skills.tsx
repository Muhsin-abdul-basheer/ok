'use client';
import { motion } from 'framer-motion';

const SkillCard = ({ title, img, level }: { title: string, img: string, level: number }) => {
    return (
        <motion.div
            whileHover={{ scale: 1.05, rotateY: 10, rotateX: 5 }}
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            className="group perspective"
        >
            <div className="relative w-full h-40 preserve-3d transition-transform duration-700 group-hover:rotate-y-180 cursor-pointer">
                {/* Front */}
                <div className="absolute inset-0 backface-hidden bg-white/5 border border-white/10 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 shadow-xl overflow-hidden">
                    <div className="absolute inset-0 bg-gradient-to-br from-indigo-500/0 to-purple-500/0 group-hover:from-indigo-500/20 group-hover:to-purple-500/20 transition-colors duration-500 z-0" />
                    <div className="flex-1 flex items-center justify-center z-10">
                        <img src={img} alt={title} className="w-16 h-16 object-contain opacity-50 group-hover:opacity-100 transition-opacity duration-500 filter grayscale group-hover:grayscale-0 saturate-200" />
                    </div>
                    <h4 className="text-lg font-bold text-white z-10 tracking-widest">{title}</h4>
                </div>

                {/* Back */}
                <div className="absolute inset-0 backface-hidden rotate-y-180 bg-zinc-900 border border-indigo-500/30 rounded-2xl p-6 flex flex-col items-center justify-center gap-4 shadow-[0_0_30px_rgba(99,102,241,0.2)]">
                    <h4 className="text-sm text-zinc-300 font-mono mb-2">PROFICIENCY</h4>
                    <div className="w-full h-2 bg-black rounded-full overflow-hidden">
                        <motion.div
                            initial={{ width: 0 }}
                            whileInView={{ width: `${level}%` }}
                            transition={{ duration: 1, delay: 0.3 }}
                            className="h-full bg-gradient-to-r from-indigo-400 to-cyan-400"
                        />
                    </div>
                    <span className="text-xs text-indigo-300 font-bold tracking-widest">{level}%</span>
                </div>
            </div>
        </motion.div>
    );
};

export default function Skills() {
    const categories = [
        {
            title: "Programming",
            skills: [
                { name: "Python", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/python/python-original.svg", level: 85 },
                { name: "JavaScript", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg", level: 90 },
                { name: "Java", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/java/java-original.svg", level: 80 },
                { name: "C", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/c/c-original.svg", level: 75 },
            ]
        },
        {
            title: "Databases",
            skills: [
                { name: "MySQL", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg", level: 90 },
                { name: "Firestore", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/firebase/firebase-plain.svg", level: 85 },
            ]
        },
        {
            title: "IT & Networking",
            skills: [
                { name: "TCP/IP & DNS", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/networkx/networkx-original.svg", level: 85 },
                { name: "Windows Server", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/windows8/windows8-original.svg", level: 80 },
                { name: "Linux", icon: "https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg", level: 75 },
            ]
        }
    ];

    return (
        <section id="skills" className="relative w-full py-32 px-8 lg:px-24 bg-black overflow-hidden z-20">
            {/* Background Glow */}
            <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-indigo-600/10 rounded-full blur-[120px] pointer-events-none" />

            <div className="max-w-7xl mx-auto relative z-10">
                <motion.div
                    initial={{ opacity: 0, y: 50 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8 }}
                    className="mb-20 text-center"
                >
                    <h2 className="text-4xl md:text-6xl font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 mb-4 tracking-tighter">
                        Technical Arsenal.
                    </h2>
                    <p className="text-zinc-400 font-light tracking-widest uppercase text-sm">Skills &amp; Technologies</p>
                </motion.div>

                <div className="space-y-20">
                    {categories.map((category, idx) => (
                        <div key={idx}>
                            <h3 className="text-2xl font-semibold text-white mb-8 border-l-4 border-indigo-500 pl-4">{category.title}</h3>
                            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-4 md:gap-6">
                                {category.skills.map(skill => (
                                    <SkillCard key={skill.name} title={skill.name} img={skill.icon} level={skill.level} />
                                ))}
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
}
