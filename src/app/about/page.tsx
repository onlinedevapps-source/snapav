"use client";

import React from "react";
import { motion } from "framer-motion";

const values = [
    { title: "INNOVATION", desc: "Always at the forefront of the latest home technology trends." },
    { title: "INTEGRITY", desc: "Honest advice and transparent pricing for every client." },
    { title: "EXCELLENCE", desc: "Uncompromising quality in every cable we pull and speaker we set." },
];

export default function AboutUsPage() {
    return (
        <div className="pt-24 pb-20 bg-transparent min-h-screen font-modern">
            {/* Hero Section */}
            <section className="py-24 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-full h-full bg-[radial-gradient(circle_at_70%_30%,rgba(124,58,237,0.1),transparent_50%)]" />
                <div className="max-w-7xl mx-auto px-6 relative z-10">
                    <motion.div
                        initial={{ opacity: 0, y: 30 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="max-w-4xl font-modern"
                    >
                        <h1 className="text-xl md:text-2xl glow-heading mb-8">
                            DESIGNING AND DELIVERING WORLD-CLASS SOLUTIONS THAT REDEFINE HOW WE LIVE, WORK, AND PLAY.
                        </h1>
                        <div className="flex flex-col md:flex-row gap-12 mt-12">
                            <div className="flex-1 glass p-8 rounded-3xl border border-white/10 group hover:border-primary/50 transition-colors">
                                <h3 className="text-lg font-bold mb-4 uppercase tracking-widest text-primary">Comprehensive Expertise</h3>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    With over 7 years of experience, we specialize in everything from smart lighting to advanced security.
                                </p>
                            </div>
                            <div className="flex-1 glass p-8 rounded-3xl border border-white/10 group hover:border-primary/50 transition-colors">
                                <h3 className="text-lg font-bold mb-4 uppercase tracking-widest text-primary">Focused on you</h3>
                                <p className="text-white/60 text-sm leading-relaxed">
                                    every system we design starts with a deep understanding of your unique lifestyle and needs.
                                </p>
                            </div>
                        </div>
                    </motion.div>
                </div>
            </section>

            {/* Mission & Vision */}
            <section className="py-24 bg-white/5 border-y border-white/5">
                <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 gap-20">
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-black uppercase tracking-tight italic">Mission</h2>
                        <p className="text-white/60 leading-relaxed text-lg italic">
                            "At SnapPro our philosophy of creating an innovative customer experience is paramount to us. We are dedicated to being good listeners to your needs and wants, and working alongside you to design a smarter, better home."
                        </p>
                    </motion.div>
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="space-y-6"
                    >
                        <h2 className="text-3xl font-black uppercase tracking-tight italic">Ready to transform?</h2>
                        <p className="text-white/60 leading-relaxed">
                            We promise to exceed your expectations by providing end-to-end luxury audio/visual technology solutions, service, and support across our Missouri, Florida, and Dubai locations.
                        </p>
                    </motion.div>
                </div>
            </section>

            {/* Grid of Images / Leadership */}
            <section className="py-24 max-w-7xl mx-auto px-6">
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6 h-[600px]">
                    <div className="md:col-span-2 glass rounded-3xl overflow-hidden relative group border border-white/5">
                        <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent z-10" />
                        <div className="absolute bottom-8 left-8 z-20">
                            <h3 className="text-2xl font-black">LEADERSHIP</h3>
                            <p className="text-white/50 text-sm max-w-md">Our team of certified professionals is dedicated to technical excellence and customer satisfaction.</p>
                        </div>
                        <div className="w-full h-full bg-white/5 flex items-center justify-center">
                            <span className="text-6xl">🏢</span>
                        </div>
                    </div>
                    <div className="space-y-6">
                        <div className="glass rounded-3xl h-1/2 overflow-hidden border border-white/5 bg-white/5 flex items-center justify-center">
                            <span className="text-4xl">🛠️</span>
                        </div>
                        <div className="glass rounded-3xl h-1/2 overflow-hidden border border-white/5 bg-white/5 flex items-center justify-center">
                            <span className="text-4xl">📈</span>
                        </div>
                    </div>
                </div>
            </section>

            {/* Values */}
            <section className="py-24 max-w-7xl mx-auto px-6 text-center">
                <h2 className="text-4xl font-black mb-16 uppercase tracking-tighter">OUR VALUES</h2>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                    {values.map((v, i) => (
                        <motion.div
                            key={v.title}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="space-y-4"
                        >
                            <h3 className="text-2xl font-black text-primary italic">{v.title}</h3>
                            <p className="text-white/50 leading-relaxed">{v.desc}</p>
                        </motion.div>
                    ))}
                </div>
            </section>
        </div>
    );
}
