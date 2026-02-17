"use client";

import React from "react";
import Services from "@/components/Services";
import { motion } from "framer-motion";

export default function ServicesPage() {
    return (
        <div className="pt-24 min-h-screen bg-black">
            <section className="py-20 text-center bg-gradient-to-b from-primary/5 to-transparent">
                <motion.h1
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="text-5xl md:text-7xl font-black tracking-tight uppercase"
                >
                    OUR SERVICES
                </motion.h1>
                <p className="text-white/50 max-w-2xl mx-auto px-6 mt-4 italic">Tailored technology solutions for the modern home and business.</p>
            </section>

            <Services />

            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="glass p-12 rounded-[3rem] border border-white/5 text-center space-y-8 relative overflow-hidden">
                    <div className="absolute top-0 left-0 w-full h-full bg-[radial-gradient(circle_at_50%_120%,rgba(124,58,237,0.1),transparent_70%)]" />
                    <h2 className="text-3xl md:text-5xl font-black tracking-tight relative z-10 italic">WANT A CUSTOM ESTIMATE?</h2>
                    <p className="text-white/60 text-lg relative z-10">We provide free consultations to understand your project and provide a detailed proposal.</p>
                    <button className="px-10 py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/80 transition-all glow-purple relative z-10">
                        Book a Consultation
                    </button>
                </div>
            </section>
        </div>
    );
}
