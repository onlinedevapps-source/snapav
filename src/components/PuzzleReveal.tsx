"use client";

import React from "react";
import { motion } from "framer-motion";

interface PuzzleRevealProps {
    children: React.ReactNode;
    direction?: "left" | "right" | "top" | "bottom" | "random";
    delay?: number;
    className?: string;
}

export default function PuzzleReveal({
    children,
    direction = "random",
    delay = 0,
    className = ""
}: PuzzleRevealProps) {
    const [mounted, setMounted] = React.useState(false);

    React.useEffect(() => {
        setMounted(true);
    }, []);

    const getInitialPos = () => {
        const offset = 100;
        switch (direction) {
            case "left": return { x: -offset, y: 0, rotate: -10 };
            case "right": return { x: offset, y: 0, rotate: 10 };
            case "top": return { x: 0, y: -offset, rotate: -5 };
            case "bottom": return { x: 0, y: offset, rotate: 5 };
            case "random":
                const angles = [-20, 20, -10, 10];
                return {
                    x: (Math.random() - 0.5) * 200,
                    y: (Math.random() - 0.5) * 200,
                    rotate: angles[Math.floor(Math.random() * angles.length)]
                };
        }
    };

    if (!mounted) return <div className={className} style={{ opacity: 0 }}>{children}</div>;

    return (
        <motion.div
            initial={{
                opacity: 0,
                scale: 0.8,
                ...getInitialPos()
            }}
            whileInView={{
                opacity: 1,
                x: 0,
                y: 0,
                scale: 1,
                rotate: 0
            }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{
                duration: 1.2,
                delay,
                ease: [0.22, 1, 0.36, 1] // Custom quint ease
            }}
            className={`${className} will-change-transform`}
            style={{ transform: "translateZ(0)" }}
        >
            {children}
        </motion.div>
    );
}
