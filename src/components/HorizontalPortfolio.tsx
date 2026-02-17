"use client";

import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

const projects = [
    {
        title: "VILLA_01",
        category: "SMART_AUTOMATION",
        image: "https://images.unsplash.com/photo-1600607687920-4e2a09cf159d?q=80&w=2070&auto=format&fit=crop",
        location: "DUBAI_MARINA"
    },
    {
        title: "CINE_PRO",
        category: "HOME_THEATER",
        image: "https://images.unsplash.com/photo-1593784991095-a205069470b6?q=80&w=2070&auto=format&fit=crop",
        location: "MIAMI_BEACH"
    },
    {
        title: "PENTHOUSE_X",
        category: "FULL_INTEGRATION",
        image: "https://images.unsplash.com/photo-1600210492486-724fe5c67fb0?q=80&w=1974&auto=format&fit=crop",
        location: "ST_LOUIS_MO"
    },
    {
        title: "OFFICE_CORE",
        category: "AV_SOLUTIONS",
        image: "https://images.unsplash.com/photo-1497366216548-37526070297c?q=80&w=2069&auto=format&fit=crop",
        location: "LONDON_UK"
    }
];

export default function HorizontalPortfolio() {
    const targetRef = useRef<HTMLDivElement>(null);
    const { scrollYProgress } = useScroll({
        target: targetRef,
    });

    const x = useTransform(scrollYProgress, [0, 1], ["0%", "-75%"]);

    return (
        <section ref={targetRef} className="relative h-[300vh] bg-transparent font-modern">
            <div className="sticky top-0 h-screen flex items-center overflow-hidden">
                <div className="absolute top-20 left-6 md:left-20 lg:left-32 z-20">
                    <h2 className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/80 mb-2">
                        PROJECT_SHOWCASE_SIGNAL
                    </h2>
                    <h3 className="text-lg md:text-xl glow-heading uppercase embossed-text">
                        EXCEPTIONAL_CRAFTSMANSHIP
                    </h3>
                </div>

                <motion.div
                    style={{ x, transform: "translateZ(0)" }}
                    className="flex gap-8 px-6 md:px-20 lg:px-32 will-change-transform"
                >
                    {projects.map((project, idx) => (
                        <motion.div
                            key={idx}
                            className="group relative h-[450px] w-[350px] md:h-[550px] md:w-[450px] overflow-hidden rounded-[2rem] glass border border-white/10 shrink-0"
                        >
                            <img
                                src={project.image}
                                alt={project.title}
                                className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-60 group-hover:opacity-100"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent" />
                            <div className="absolute bottom-8 left-8 right-8">
                                <p className="text-[10px] text-primary font-bold tracking-[0.2em] mb-2 uppercase">
                                    {project.category}
                                </p>
                                <h4 className="text-2xl font-black text-white italic tracking-tight mb-1">
                                    {project.title}
                                </h4>
                                <p className="text-[10px] text-white/40 tracking-[0.3em] uppercase">
                                    {project.location} // LIVE_FEED
                                </p>
                            </div>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
}
