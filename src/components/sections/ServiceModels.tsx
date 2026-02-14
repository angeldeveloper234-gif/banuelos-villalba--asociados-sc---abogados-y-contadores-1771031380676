import { motion } from "framer-motion";
import { Check } from "lucide-react";
import { Button } from "@/components/ui/button";

const services = [
    {
        name: "Consulta Inicial",
        price: "Asesoría",
        features: ["Diagnóstico Legal", "Revisión Fiscal", "Presupuesto Claro"]
    },
    {
        name: "Defensa Integral",
        price: "Iguala",
        features: ["Representación Total", "Gestión Contable", "Soporte Prioritario"],
        highlight: true
    },
    {
        name: "Corporativo",
        price: "A Medida",
        features: ["Auditoría Fiscal", "Blindaje Legal", "Consultoría Híbrida"]
    }
];

export function ServiceModels() {
    return (
        <section id="services" className="py-32 bg-[#030303] relative">
             {/* Background Noise Texture Overlay */}
             <div className="absolute inset-0 opacity-10 pointer-events-none bg-[url('https://grainy-gradients.vercel.app/noise.svg')] mix-blend-overlay"></div>

            <div className="container mx-auto px-4">
                <div className="text-center mb-20">
                    <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">Modelos de Servicio</h2>
                    <p className="text-zinc-500">Transparencia y compromiso en cada etapa.</p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
                    {services.map((service, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className={`
                                relative p-10 flex flex-col border backdrop-blur-md transition-all duration-300
                                ${service.highlight 
                                    ? 'bg-white/5 border-[#C6A87C]/30 shadow-[0_0_30px_rgba(198,168,124,0.1)]' 
                                    : 'bg-white/5 border-white/10 hover:border-white/20'}
                            `}
                        >
                            {service.highlight && (
                                <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 bg-[#C6A87C] text-black text-xs font-bold px-4 py-1 uppercase tracking-widest">
                                    Recomendado
                                </div>
                            )}

                            <h3 className="text-xl font-serif text-white mb-2">{service.name}</h3>
                            <div className="text-3xl font-bold text-[#C6A87C] mb-8 font-serif">{service.price}</div>

                            <ul className="space-y-4 mb-10 flex-1">
                                {service.features.map((f, i) => (
                                    <li key={i} className="flex items-center gap-3 text-zinc-400 text-sm">
                                        <Check className="w-4 h-4 text-[#C6A87C]" />
                                        {f}
                                    </li>
                                ))}
                            </ul>

                            <Button 
                                className={`
                                    w-full rounded-none py-6 uppercase tracking-widest text-xs font-bold
                                    ${service.highlight ? 'bg-[#C6A87C] text-black hover:bg-white' : 'bg-transparent border border-white/20 text-white hover:bg-white/10'}
                                `}
                            >
                                Solicitar
                            </Button>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
}