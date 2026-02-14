import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const items = [
    {
        author: "Dali Itzel Mariscal",
        text: "Todos los que busquen calidad y excelencia, este es el mejor lugar. Resolvieron todas mis dudas fácilmente.",
        image: "https://images.unsplash.com/photo-1560250097-0b93528c311a?q=80&w=400&auto=format&fit=crop"
    },
    {
        author: "Josefina Bucio",
        text: "¡Excelente servicio! La atención es muy certera, te hacen sentir en confianza y seguros.",
        image: "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=400&auto=format&fit=crop"
    }
];

export function Testimonials() {
    return (
        <section id="testimonials" className="bg-[#030303] text-white overflow-hidden">
            {items.map((item, index) => (
                <div key={index} className={`flex flex-col ${index % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'} min-h-[60vh]`}>
                    {/* Image Side */}
                    <motion.div 
                        initial={{ opacity: 0 }}
                        whileInView={{ opacity: 1 }}
                        viewport={{ once: true }}
                        className="w-full md:w-1/2 relative min-h-[300px] md:min-h-full"
                    >
                        <img 
                            src={item.image} 
                            alt={item.author} 
                            className="absolute inset-0 w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
                        />
                        <div className="absolute inset-0 bg-[#030303]/20" />
                    </motion.div>

                    {/* Text Side */}
                    <div className="w-full md:w-1/2 flex items-center justify-center p-12 md:p-24 bg-[#0a0a0a] border-y border-white/5">
                        <motion.div
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            className="max-w-md"
                        >
                            <Quote className="w-12 h-12 text-[#C6A87C] mb-8 opacity-50" />
                            <p className="text-2xl md:text-3xl font-serif leading-relaxed mb-8 text-zinc-200">
                                "{item.text}"
                            </p>
                            <div className="flex items-center gap-4">
                                <div className="h-px w-12 bg-[#C6A87C]" />
                                <span className="text-[#C6A87C] uppercase tracking-widest text-sm font-semibold">
                                    {item.author}
                                </span>
                            </div>
                        </motion.div>
                    </div>
                </div>
            ))}
        </section>
    );
}