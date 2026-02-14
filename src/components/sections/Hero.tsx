import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";

export function Hero() {
    return (
        <section className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden pt-20 bg-[#030303] text-white">
            {/* Background Image with Overlay */}
            <div className="absolute inset-0 z-0">
                <img 
                    src="https://images.unsplash.com/photo-1486406146926-c627a92ad1ab?q=80&w=2000&auto=format&fit=crop" 
                    alt="Law Office Architecture" 
                    className="w-full h-full object-cover opacity-20 grayscale"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#030303] via-[#030303]/80 to-transparent" />
            </div>

            <div className="container px-4 md:px-6 relative z-10 flex flex-col md:flex-row items-center justify-between gap-12">
                
                {/* Text Content */}
                <motion.div 
                    initial={{ opacity: 0, x: -50 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 1, ease: "easeOut" }}
                    className="flex-1 text-left"
                >
                    <div className="font-serif font-bold tracking-tighter mb-8 leading-tight">
                        <h1>
                            <span className="block text-white/40 italic text-4xl md:text-5xl mb-4 font-light">Reinventando la</span> 
                            <span className="block text-white text-6xl md:text-8xl">DEFENSA</span> 
                            <span className="block text-[#C6A87C] ml-0 md:ml-20 text-6xl md:text-8xl">INTEGRAL</span>
                        </h1>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.4 }}
                        className="max-w-xl text-lg text-zinc-400 mb-12 leading-relaxed border-l-2 border-[#C6A87C] pl-6"
                    >
                        Abogados y Contadores en Puebla. Soluciones pragmáticas y éticas para su tranquilidad jurídica y fiscal.
                    </motion.p>

                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.8, delay: 0.6 }}
                    >
                        <Button size="lg" className="bg-[#C6A87C] text-black hover:bg-white rounded-none px-8 py-6 text-lg tracking-widest uppercase font-semibold transition-all duration-300">
                            Conozca Más
                        </Button>
                    </motion.div>
                </motion.div>

                {/* Floating Card / Visual Element */}
                <motion.div
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    transition={{ duration: 1, delay: 0.2 }}
                    className="hidden md:block w-72 h-96 border border-white/10 bg-white/5 backdrop-blur-sm relative p-8"
                >
                    <div className="absolute top-0 right-0 w-20 h-20 border-t-2 border-r-2 border-[#C6A87C]" />
                    <div className="absolute bottom-0 left-0 w-20 h-20 border-b-2 border-l-2 border-[#C6A87C]" />
                    
                    <div className="h-full flex flex-col justify-end">
                        <p className="text-[#C6A87C] font-serif italic text-2xl">Torre Omega | Puebla</p>
                        <p className="text-zinc-500 text-sm mt-2 uppercase tracking-widest">Sede Corporativa</p>
                    </div>
                </motion.div>
            </div>
        </section>
    );
}