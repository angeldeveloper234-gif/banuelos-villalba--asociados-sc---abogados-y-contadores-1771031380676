import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

const areas = [
    {
        number: "01",
        title: "Derecho Civil",
        desc: "Protección de patrimonio y contratos."
    },
    {
        number: "02",
        title: "Mercantil",
        desc: "Estrategias corporativas y comerciales."
    },
    {
        number: "03",
        title: "Defensa Penal",
        desc: "Representación legal rigurosa."
    },
    {
        number: "04",
        title: "Laboral",
        desc: "Gestión de relaciones de trabajo."
    },
    {
        number: "05",
        title: "Fiscal y Contable",
        desc: "Auditoría y estrategia tributaria."
    }
];

export function PracticeAreas() {
    return (
        <section id="practice-areas" className="py-32 bg-[#030303] text-white border-t border-white/5">
            <div className="container mx-auto px-4">
                <div className="flex flex-col md:flex-row justify-between items-end mb-20">
                    <h2 className="text-4xl md:text-6xl font-serif font-bold text-white">
                        Áreas de <span className="text-[#C6A87C] italic">Práctica</span>
                    </h2>
                    <p className="text-zinc-500 max-w-sm text-right mt-6 md:mt-0">
                        Un enfoque multidisciplinario para problemas complejos.
                    </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-12 border-t border-l border-white/10">
                    {areas.map((area, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`
                                group relative p-8 md:p-12 border-b border-r border-white/10 hover:bg-white/5 transition-colors duration-500 cursor-pointer
                                ${index < 2 ? 'md:col-span-6' : 'md:col-span-4'}
                            `}
                        >
                            <div className="flex justify-between items-start mb-12">
                                <span className="text-[#C6A87C] font-mono text-sm tracking-widest">{area.number}</span>
                                <ArrowUpRight className="w-6 h-6 text-zinc-600 group-hover:text-[#C6A87C] transition-colors" />
                            </div>
                            
                            <h3 className="text-2xl md:text-3xl font-serif mb-4 group-hover:translate-x-2 transition-transform duration-300">
                                {area.title}
                            </h3>
                            <p className="text-zinc-500 group-hover:text-zinc-300 transition-colors">
                                {area.desc}
                            </p>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}