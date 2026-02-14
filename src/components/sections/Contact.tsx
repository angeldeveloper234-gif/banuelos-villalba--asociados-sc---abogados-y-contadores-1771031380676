import { motion } from "framer-motion";
import { MapPin, Phone, Mail, Facebook } from "lucide-react";

export function Contact() {
    return (
        <section id="contact" className="bg-[#030303] text-white border-t border-white/5 grid grid-cols-1 md:grid-cols-2">
            {/* Info Side */}
            <div className="p-12 md:p-24 flex flex-col justify-center bg-[#0a0a0a]">
                <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                >
                    <h2 className="text-4xl md:text-5xl font-serif font-bold mb-12">Contacto</h2>
                    
                    <div className="space-y-8">
                        <div className="flex items-start gap-6">
                            <MapPin className="w-6 h-6 text-[#C6A87C] mt-1" />
                            <div>
                                <h4 className="font-serif text-lg mb-2">Ubicación</h4>
                                <p className="text-zinc-400 leading-relaxed">Torre Omega, Centro Mayor,<br />Puebla, México</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <Phone className="w-6 h-6 text-[#C6A87C] mt-1" />
                            <div>
                                <h4 className="font-serif text-lg mb-2">Teléfono</h4>
                                <p className="text-zinc-400">+52 222 435 7172</p>
                            </div>
                        </div>

                        <div className="flex items-start gap-6">
                            <Mail className="w-6 h-6 text-[#C6A87C] mt-1" />
                            <div>
                                <h4 className="font-serif text-lg mb-2">Email</h4>
                                <p className="text-zinc-400">contacto@banuelosvillalba.com</p>
                            </div>
                        </div>
                    </div>

                    <div className="mt-16">
                        <a 
                            href="https://www.facebook.com/p/Villalba-Abogados-61556935776456/" 
                            target="_blank" 
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-2 text-[#C6A87C] hover:text-white transition-colors uppercase tracking-widest text-sm font-bold"
                        >
                            <Facebook className="w-5 h-5" />
                            Síguenos en Facebook
                        </a>
                    </div>
                </motion.div>
            </div>

            {/* Map Side */}
            <div className="h-[400px] md:h-auto relative overflow-hidden">
                 <iframe 
                    src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3771.423793086958!2d-98.2498512!3d19.0607008!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2zMTnCsDAzJzM4LjUiTiA5OMKwMTQnNTkuNSJX!5e0!3m2!1sen!2smx!4v1625680000000!5m2!1sen!2smx" 
                    width="100%" 
                    height="100%" 
                    style={{ border: 0 }} 
                    allowFullScreen 
                    loading="lazy" 
                    className="grayscale invert contrast-125 brightness-75"
                ></iframe>
                <div className="absolute inset-0 pointer-events-none border-l border-white/10"></div>
            </div>
        </section>
    );
}