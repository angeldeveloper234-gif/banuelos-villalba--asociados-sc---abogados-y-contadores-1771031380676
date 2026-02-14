export const config = {
    // Unique Client ID for this Landing Page
    landingClientId: "fcbd9a3c-5882-4a37-88a1-a22430fac49c",

    // Webhook for the 'SpeedContactForm' (Leads)
    contactFormWebhook: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/contact-form",

    // Supabase Configuration
    supabase: {
        url: import.meta.env.VITE_SUPABASE_URL,
        anonKey: import.meta.env.VITE_SUPABASE_ANON_KEY,
    },

    // External Links
    bookingUrl: "https://calendly.com/", 
    paymentLink: "https://buy.stripe.com/", 
    googleMapsReviewUrl: "https://search.google.com/local/writereview?placeid=YOUR_PLACE_ID",

    // Chatbot Configuration
    chatbot: {
        webhookUrl: import.meta.env.VITE_N8N_CHAT_WEBHOOK || "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook/187f7214-634a-4ba4-ae42-f1518eb50fa2/chat",
        
        ui: {
            title: "Asistente Legal IA",
            subtitle: "En línea - Bañuelos Villalba",
            footerText: "Potenciado por Agencia IA",
            primaryColor: "bg-[#C6A87C] hover:bg-[#b0956e]", 
            gradient: "from-[#C6A87C] to-[#8c7350]",
            accentColor: "bg-green-500"
        },
        
        messages: {
            welcome: "¡Hola! 👋 Bienvenido a Bañuelos Villalba & Asociados. ¿En qué podemos asesorarle hoy?",
            reset: "Conversación reiniciada. ¿En qué más puedo ayudarle?",
            error: "Lo siento, hubo un error de conexión. Por favor intente de nuevo.",
            fallback: "Disculpe, no entendí bien. ¿Podría reformular su consulta?",
            negativeIntentKeywords: ['no me sirve', 'inútil', 'basura', 'humano', 'persona']
        }
    },

    // Demo User Data
    demoUser: {
        name: "Visitante Demo",
        email: "visitante@demo.com",
        whatsapp: "+521234567890"
    },

    // Analytics Configuration
    analytics: {
        webhookUrl: "https://cartographic-shamika-predetrimental.ngrok-free.dev/webhook-test/analytics",
        enabled: true
    }
};