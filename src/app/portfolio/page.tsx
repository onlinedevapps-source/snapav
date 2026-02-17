"use client";

import React from "react";
import { motion } from "framer-motion";

const projects = [
    { title: "Modern Villa", category: "Smart Home", location: "Dubai, UAE" },
    { title: "Luxury Penthouse", category: "Home Theater", location: "Miami, FL" },
    { title: "Corporate HQ", category: "Audio Visual", location: "St. Louis, MO" },
    { title: "Smart Estate", category: "Full Integration", location: "Palm Jumeirah" },
    { title: "Media Room Pro", category: "Home Theater", location: "Orlando, FL" },
    { title: "Tech Haven", category: "Security & Networking", location: "Naples, FL" },
];

export default function PortfolioPage() {
    return (
        <div className="pt-24 pb-20 bg-transparent min-h-screen font-modern">
            <section className="py-20 text-center relative overflow-hidden font-modern">
                <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_0%,rgba(124,58,237,0.1),transparent_70%)]" />
                <motion.h2
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/80 mb-4"
                >
                    Our Portfolio_SIGNAL
                </motion.h2>
                <motion.h1
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-xl md:text-2xl glow-heading uppercase"
                >
                    EXPERIENCE THE EXTRAORDINARY
                </motion.h1>
            </section>

            <section className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                {projects.map((project, i) => (
                    <motion.div
                        key={project.title}
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        transition={{ delay: i * 0.1 }}
                        viewport={{ once: true }}
                        className="group relative aspect-[4/5] rounded-3xl overflow-hidden glass border border-white/5 hover:border-primary/50 transition-all"
                    >
                        <div className="absolute inset-0 bg-white/5 flex items-center justify-center text-4xl group-hover:scale-110 transition-transform duration-700">🖼️</div>
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                        <div className="absolute bottom-8 left-8 space-y-2">
                            <span className="text-xs font-bold text-primary uppercase tracking-widest">{project.category}</span>
                            <h3 className="text-2xl font-bold">{project.title}</h3>
                            <p className="text-white/50 text-xs">{project.location}</p>
                        </div>
                    </motion.div>
                ))}
            </section>
        </div>
    );
}
