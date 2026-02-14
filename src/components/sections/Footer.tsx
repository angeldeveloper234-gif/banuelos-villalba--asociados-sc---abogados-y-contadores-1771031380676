import { motion } from "framer-motion";

export function Footer() {
    return (
        <footer className="bg-[#030303] text-white py-20 border-t border-white/10">
            <div className="container mx-auto px-4 text-center">
                <motion.h2 
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="text-5xl md:text-8xl font-serif font-bold tracking-tighter text-[#1a1a1a] select-none"
                >
                    BAÑUELOS & ASOC.
                </motion.h2>
                
                <div className="mt-12 flex flex-col md:flex-row justify-between items-center text-xs text-zinc-600 uppercase tracking-widest">
                    <p>© {new Date().getFullYear()} Bañuelos Villalba & Asociados S.C.</p>
                    <div className="flex gap-8 mt-4 md:mt-0">
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Aviso de Privacidad</a>
                        <a href="#" className="hover:text-[#C6A87C] transition-colors">Términos Legales</a>
                    </div>
                </div>
            </div>
        </footer>
    );
}