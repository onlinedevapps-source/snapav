"use client";

import React from "react";
import PuzzleReveal from "./PuzzleReveal";

export default function About() {
    return (
        <section id="about" className="py-24 bg-transparent relative overflow-hidden font-modern">
            <div className="max-w-7xl mx-auto px-6">
                <div className="flex flex-col lg:flex-row items-center gap-16">
                    {/* Image Side */}
                    <PuzzleReveal direction="left" delay={0.2} className="flex-1 relative">
                        <div className="aspect-square rounded-3xl overflow-hidden glass border border-white/10 relative group">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/20 via-transparent to-accent/20 opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
                            <div className="w-full h-full flex items-center justify-center bg-white/5 relative">
                                <div className="absolute top-4 left-4 text-[8px] text-white/20 font-mono">SCAN_MODE: ACTIVE</div>
                                <div className="absolute bottom-4 right-4 text-[8px] text-white/20 font-mono">OBJECT_DETECTION_v2.4</div>
                                <div className="text-center p-12">
                                    <div className="text-6xl mb-4 animate-pulse">🏠</div>
                                    <p className="text-white/30 font-bold uppercase tracking-widest text-sm">
                                        Premium Smart Home Integration
                                    </p>
                                </div>
                            </div>
                        </div>
                        {/* Floating Element */}
                        <div className="absolute -bottom-6 -right-6 glass p-6 rounded-2xl border border-white/10 hidden md:block z-10">
                            <div className="text-3xl font-black text-primary">7+</div>
                            <div className="text-[10px] uppercase font-bold tracking-widest text-white/50">Years of Excellence</div>
                        </div>
                    </PuzzleReveal>

                    {/* Text Side */}
                    <div className="flex-1 space-y-8 font-modern">
                        <PuzzleReveal direction="top" delay={0.4}>
                            <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/80">
                                Our Vision_SIGNAL
                            </h2>
                        </PuzzleReveal>
                        <PuzzleReveal direction="right" delay={0.5}>
                            <h3 className="text-lg md:text-xl glow-heading embossed-text">
                                BEYOND SMART HOMES
                            </h3>
                        </PuzzleReveal>
                        <PuzzleReveal direction="bottom" delay={0.6}>
                            <p className="text-[10px] md:text-xs text-white/50 leading-relaxed uppercase tracking-wider">
                                At SnapPro, our philosophy of creating an innovative customer experience is paramount. We don't just install gadgets; we design lifestyles.
                            </p>
                        </PuzzleReveal>

                        <div className="space-y-4">
                            {[
                                "Dedicated listeners to your unique needs and wants.",
                                "End-to-end luxury technology solutions.",
                                "Unmatched service and long-term support."
                            ].map((item, idx) => (
                                <PuzzleReveal key={idx} direction="right" delay={0.7 + idx * 0.1}>
                                    <div className="flex items-start gap-4">
                                        <div className="w-6 h-6 rounded-full bg-primary/20 flex items-center justify-center mt-1">
                                            <div className="w-2 h-2 rounded-full bg-primary" />
                                        </div>
                                        <p className="text-white/60">{item}</p>
                                    </div>
                                </PuzzleReveal>
                            ))}
                        </div>

                        <PuzzleReveal direction="bottom" delay={1}>
                            <button className="px-8 py-3 rounded-full glass border border-white/10 text-white font-bold hover:bg-white/5 transition-all">
                                Learn Our Story
                            </button>
                        </PuzzleReveal>
                    </div>
                </div>
            </div>
        </section>
    );
}
