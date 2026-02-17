import Hero from "@/components/Hero";
import Services from "@/components/Services";
import About from "@/components/About";
import Partners from "@/components/Partners";
import HorizontalPortfolio from "@/components/HorizontalPortfolio";

export default function Home() {
  return (
    <div className="flex flex-col">
      <Hero />
      <Partners />
      <HorizontalPortfolio />
      <Services />
      <About />

      {/* Testimonials / Success Stories section can go here */}
      <section className="py-24 glass border-y border-white/5 bg-gradient-to-b from-black to-zinc-900/20">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-3xl font-black mb-8 italic">"SnapPro exceeded my expectations. Their attention to detail earned a customer for life."</h2>
          <div className="flex items-center justify-center gap-4">
            <div className="w-12 h-12 rounded-full bg-primary/20 border border-primary/40 flex items-center justify-center font-bold">TK</div>
            <div className="text-left">
              <div className="font-bold">Tony K.</div>
              <div className="text-sm text-white/50 uppercase tracking-widest">St. Louis, MO</div>
            </div>
          </div>
        </div>
      </section>

      {/* Ready CTA */}
      <section className="py-32 bg-black text-center relative overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-primary to-transparent" />
        <div className="max-w-4xl mx-auto px-6 space-y-8">
          <h2 className="text-4xl md:text-6xl font-black tracking-tight">READY TO CREATE YOUR SPACE TOGETHER?</h2>
          <p className="text-white/60 text-lg">Schedule your free consultation today and transform your home.</p>
          <button className="px-10 py-5 rounded-full bg-primary text-white font-black text-xl hover:bg-primary/80 transition-all glow-purple">
            CONTACT US
          </button>
        </div>
      </section>
    </div>
  );
}
