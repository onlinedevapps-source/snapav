"use client";

import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

export default function Hero() {
    const headline = "Better Living Through Smart technology";

    const videos = [
        "/videos/hero/23c46f19-6171-4358-8b5f-172268fcffc2_hd.mp4",
        "/videos/hero/5968b943-8be8-40bd-89d8-c31111bdc2f7_hd.mp4",
        "/videos/hero/grok-video-4006fb88-3ec5-444c-a2ca-44c6e96d7a5a (1).mp4",
        "/videos/hero/grok-video-4006fb88-3ec5-444c-a2ca-44c6e96d7a5a.mp4"
    ];

    const [activeIndex, setActiveIndex] = useState(0);

    useEffect(() => {
        const interval = setInterval(() => {
            setActiveIndex((prev) => (prev + 1) % videos.length);
        }, 6000); // Change video every 6 seconds
        return () => clearInterval(interval);
    }, [videos.length]);

    const sentence = {
        hidden: { opacity: 1 },
        visible: {
            opacity: 1,
            transition: {
                delay: 0.5,
                staggerChildren: 0.05,
            },
        },
    };

    const letter = {
        hidden: { opacity: 0, y: 50 },
        visible: {
            opacity: 1,
            y: 0,
        },
    };

    return (
        <section className="relative h-screen min-h-[600px] flex items-start justify-start overflow-hidden pt-32 px-6 md:px-20 lg:px-32 bg-transparent">
            {/* Cinematic Showcase Stock */}
            <div className="absolute inset-0 z-0 bg-black">
                <AnimatePresence mode="popLayout">
                    <motion.div
                        key={videos[activeIndex]}
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        transition={{ duration: 2, ease: "easeInOut" }}
                        className="absolute inset-0 will-change-transform"
                        style={{ transform: "translateZ(0)" }}
                    >
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="absolute inset-0 w-full h-full object-cover filter brightness-[1.4] contrast-[1.1] saturate-[1.2]"
                        >
                            <source src={videos[activeIndex]} type="video/mp4" />
                        </video>
                    </motion.div>
                </AnimatePresence>

                {/* Ultra-Minimal Overlays for Maximum Brightness */}
                <div className="absolute inset-0 bg-black/10 z-10 pointer-events-none" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-black/5 z-10 pointer-events-none" />

                {/* HUD Progress Indicators */}
                <div className="absolute bottom-10 right-10 flex gap-4 z-20">
                    {videos.map((_, idx) => (
                        <div
                            key={idx}
                            className="relative h-[2px] w-12 bg-white/10 rounded-full overflow-hidden"
                        >
                            {activeIndex === idx && (
                                <motion.div
                                    initial={{ width: 0 }}
                                    animate={{ width: "100%" }}
                                    transition={{ duration: 6, ease: "linear" }}
                                    className="absolute inset-0 bg-primary/80 shadow-[0_0_15px_rgba(124,58,237,0.8)]"
                                />
                            )}
                        </div>
                    ))}
                </div>

                <div className="absolute top-10 right-10 flex items-center gap-2 z-20">
                    <div className="w-1 h-1 rounded-full bg-primary animate-pulse shadow-[0_0_10px_rgba(124,58,237,1)]" />
                    <span className="text-[10px] uppercase tracking-[0.4em] text-white/50 font-modern">
                        MASTER_FEED // {String(activeIndex + 1).padStart(2, '0')}
                    </span>
                </div>
            </div>

            <div className="absolute inset-0 bg-black/20 z-10 pointer-events-none" />

            {/* Hero Content */}
            <div className="relative z-30 max-w-lg w-full">
                <motion.div
                    variants={sentence}
                    initial="hidden"
                    animate="visible"
                    className="space-y-6"
                >
                    <div className="space-y-2">
                        <motion.h1 className="text-base md:text-xl lg:text-3xl font-heading font-bold uppercase leading-[1.1] tracking-tighter text-white embossed-text">
                            {headline.split("").map((char, index) => (
                                <motion.span key={char + "-" + index} variants={letter} className="inline-block">
                                    {char === " " ? "\u00A0" : char}
                                </motion.span>
                            ))}
                            <motion.span
                                animate={{ opacity: [0, 1, 0] }}
                                transition={{ repeat: Infinity, duration: 0.8 }}
                                className="inline-block w-[2px] h-[0.7em] bg-primary ml-2 align-middle shadow-[0_0_15px_rgba(124,58,237,0.8)]"
                            />
                        </motion.h1>
                    </div>

                    <motion.p
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 2.5, duration: 1 }}
                        className="text-[10px] md:text-xs text-white/40 max-w-sm leading-relaxed font-modern tracking-[0.2em] text-left uppercase border-l border-primary/30 pl-4"
                    >
                        Designing and delivering world-class home automation and AV solutions that redefine how you live, work, and play.
                    </motion.p>
                </motion.div>
            </div>

            {/* Scroll Indicator */}
            <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ delay: 4, duration: 1 }}
                className="absolute bottom-10 left-6 md:left-20 lg:left-32 hidden md:block z-30"
            >
                <div className="w-4 h-7 rounded-full border border-white/10 flex justify-center p-1">
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ repeat: Infinity, duration: 1.5 }}
                        className="w-1 h-1 bg-white/20 rounded-full"
                    />
                </div>
            </motion.div>
        </section>
    );
}
