"use client";

import React from "react";
import { motion } from "framer-motion";
import { Home, Tv, Shield, Speaker, Lightbulb, Wifi } from "lucide-react";
import PuzzleReveal from "./PuzzleReveal";

const services = [
    {
        title: "Smart Home Automation",
        description: "End-to-end integration for lighting, climate, and security controlled from any device.",
        icon: Home,
        color: "from-purple-500/20 to-purple-500/0",
    },
    {
        title: "Audio Visual Systems",
        description: "Immersive sound and high-definition visual solutions for every room in your home.",
        icon: Tv,
        color: "from-blue-500/20 to-blue-500/0",
    },
    {
        title: "Security & Surveillance",
        description: "Advanced camera systems and 24/7 monitoring to protect what matters most.",
        icon: Shield,
        color: "from-cyan-500/20 to-cyan-500/0",
    },
    {
        title: "Whole Home Audio",
        description: "Seamlessly hidden speakers that deliver crystal-clear audio throughout your living space.",
        icon: Speaker,
        color: "from-indigo-500/20 to-indigo-500/0",
    },
    {
        title: "Lighting Control",
        description: "Smart lighting scenes that adapt to your mood and save energy automatically.",
        icon: Lightbulb,
        color: "from-orange-500/20 to-orange-500/0",
    },
    {
        title: "Networking & Wifi",
        description: "Enterprise-grade connectivity that ensures your smart home never skips a beat.",
        icon: Wifi,
        color: "from-emerald-500/20 to-emerald-500/0",
    },
];

const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
        opacity: 1,
        transition: {
            staggerChildren: 0.1,
        },
    },
};

const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } },
};

export default function Services() {
    return (
        <section id="services" className="py-24 bg-transparent relative overflow-hidden">
            {/* Background Decor */}
            <div className="absolute top-1/2 left-0 w-full h-[1px] bg-gradient-to-r from-transparent via-white/5 to-transparent" />

            <div className="max-w-7xl mx-auto px-6 font-modern">
                <div className="text-center mb-16 space-y-4">
                    <PuzzleReveal direction="top" delay={0.1}>
                        <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/80 mb-2">
                            Our Expertise_SIGNAL
                        </h2>
                    </PuzzleReveal>
                    <PuzzleReveal direction="bottom" delay={0.2}>
                        <h3 className="text-lg md:text-xl glow-heading embossed-text">
                            WORLD-CLASS SOLUTIONS
                        </h3>
                    </PuzzleReveal>
                    <PuzzleReveal direction="bottom" delay={0.3}>
                        <p className="text-white/40 max-w-2xl mx-auto text-[10px] uppercase tracking-wider">
                            We specialize in custom electronic design and installation, offering technology that seamlessly integrates into your lifestyle.
                        </p>
                    </PuzzleReveal>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {services.map((service, index) => (
                        <PuzzleReveal
                            key={service.title}
                            direction="random"
                            delay={index * 0.1 + 0.4}
                        >
                            <motion.div
                                whileHover={{ y: -10 }}
                                className="relative group p-8 rounded-2xl glass border border-white/5 overflow-hidden transition-all hover:border-white/20"
                            >
                                {/* Card Background Glow */}
                                <div className={`absolute inset-0 bg-gradient-to-br ${service.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />

                                <div className="relative z-10 space-y-6">
                                    <div className="w-14 h-14 rounded-xl glass border border-white/10 flex items-center justify-center text-primary group-hover:scale-110 transition-transform">
                                        <service.icon size={28} />
                                    </div>
                                    <div>
                                        <h4 className="text-xl font-bold mb-3">{service.title}</h4>
                                        <p className="text-white/50 text-sm leading-relaxed">
                                            {service.description}
                                        </p>
                                    </div>
                                    <div className="pt-4">
                                        <span className="text-xs font-bold uppercase tracking-widest text-primary/0 group-hover:text-primary transition-all duration-300">
                                            Learn More &rarr;
                                        </span>
                                    </div>
                                </div>
                            </motion.div>
                        </PuzzleReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
