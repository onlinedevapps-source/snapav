import PuzzleReveal from "./PuzzleReveal";

const partners = [
    "SAVANT", "Control4", "BANG & OLUFSEN", "SONANCE", "AudioControl", "KEF"
];

export default function Partners() {
    return (
        <section className="py-20 bg-black/50 border-y border-white/5">
            <div className="max-w-7xl mx-auto px-6">
                <div className="text-center mb-12">
                    <PuzzleReveal direction="top">
                        <p className="text-[10px] uppercase font-bold tracking-[0.4em] text-white/30">
                            Trusted by World-Class Brands
                        </p>
                    </PuzzleReveal>
                </div>
                <div className="flex flex-wrap items-center justify-center gap-12 md:gap-20 opacity-40 hover:opacity-100 transition-opacity duration-500">
                    {partners.map((partner, index) => (
                        <PuzzleReveal
                            key={partner}
                            direction="bottom"
                            delay={index * 0.1}
                        >
                            <div className="text-xl md:text-2xl font-black tracking-tighter text-white grayscale hover:grayscale-0 transition-all cursor-default">
                                {partner}
                            </div>
                        </PuzzleReveal>
                    ))}
                </div>
            </div>
        </section>
    );
}
