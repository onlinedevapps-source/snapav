"use client";

import React from "react";

export default function BackgroundWaves() {
    return (
        <div className="fixed inset-0 z-[-1] pointer-events-none overflow-hidden bg-black">
            {/* Deep Purple Glow Base */}
            <div className="absolute bottom-0 left-0 w-full h-[60vh] bg-gradient-to-t from-[#7C3AED]/40 via-[#7C3AED]/10 to-transparent blur-[120px]" />

            {/* Wave SVG */}
            <svg
                viewBox="0 0 1440 800"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
                className="absolute bottom-0 right-[-10%] w-[120%] h-auto opacity-30 select-none"
            >
                {[...Array(8)].map((_, i) => (
                    <path
                        key={i}
                        d={`M-100 ${800 - i * 40}C300 ${700 - i * 50} 800 ${900 - i * 30} 1600 ${600 - i * 60}`}
                        stroke="white"
                        strokeWidth="0.8"
                        strokeOpacity={0.8 - i * i * 0.01}
                        className="animate-pulse"
                        style={{ animationDuration: `${3 + i}s` }}
                    />
                ))}
            </svg>

            {/* Central Flare and Highlights */}
            <div className="absolute top-[25%] right-[20%] w-[1px] h-[1px] bg-white rounded-full shadow-[0_0_120px_40px_rgba(255,255,255,0.15),0_0_20px_2px_rgba(255,255,255,0.4)]" />
            <div className="absolute bottom-[10%] left-[10%] w-[1px] h-[1px] bg-primary rounded-full shadow-[0_0_150px_60px_rgba(124,58,237,0.2)]" />
        </div>
    );
}
