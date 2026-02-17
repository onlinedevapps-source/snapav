"use client";

import React from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, ChevronDown, Send } from "lucide-react";

const faqs = [
    { q: "What areas do you serve?", a: "We provide services in Missouri, Florida, and Dubai." },
    { q: "Do you offer free consultations?", a: "Yes, we offer free home and business consultations." },
    { q: "How long does a typical installation take?", a: "It depends on the scope, but most residential projects take 1-3 weeks." },
    { q: "Do you provide ongoing support?", a: "Absolutely. We offer various support packages for peace of mind." },
];

export default function ContactPage() {
    return (
        <div className="pt-24 pb-20 bg-transparent min-h-screen font-modern">
            {/* Header */}
            <section className="py-20 bg-gradient-to-b from-primary/10 to-transparent">
                <div className="max-w-7xl mx-auto px-6 text-center font-modern">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-[10px] font-bold uppercase tracking-[0.4em] text-primary/80 mb-4"
                    >
                        Get In Touch_SIGNAL
                    </motion.h2>
                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-xl md:text-2xl glow-heading"
                    >
                        TELL US ABOUT <br /> YOUR PROJECT
                    </motion.h1>
                </div>
            </section>

            {/* Form Section */}
            <section className="max-w-7xl mx-auto px-6 -mt-10">
                <div className="flex flex-col lg:flex-row gap-12">
                    {/* Form */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="flex-[2] glass p-10 rounded-3xl border border-white/10 relative overflow-hidden"
                    >
                        <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 blur-[80px] -z-1" />

                        <form className="space-y-6 relative z-10">
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/50">First Name*</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="John" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/50">Last Name*</label>
                                    <input type="text" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Doe" />
                                </div>
                            </div>
                            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/50">Phone*</label>
                                    <input type="tel" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="+1 (000) 000-0000" />
                                </div>
                                <div className="space-y-2">
                                    <label className="text-xs font-bold uppercase tracking-widest text-white/50">Email*</label>
                                    <input type="email" className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="john@example.com" />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/50">Subject</label>
                                <div className="relative">
                                    <select className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary appearance-none cursor-pointer">
                                        <option>Smart Home Integration</option>
                                        <option>Audio Visual Setup</option>
                                        <option>Security Systems</option>
                                        <option>Other Enquiry</option>
                                    </select>
                                    <ChevronDown className="absolute right-4 top-1/2 -translate-y-1/2 text-white/30 pointer-events-none" size={18} />
                                </div>
                            </div>
                            <div className="space-y-2">
                                <label className="text-xs font-bold uppercase tracking-widest text-white/50">Message*</label>
                                <textarea rows={4} className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 focus:outline-none focus:border-primary transition-colors" placeholder="Tell us more about your vision..." />
                            </div>
                            <button className="w-full py-4 rounded-xl bg-primary text-white font-bold text-lg hover:bg-primary/80 transition-all glow-purple flex items-center justify-center gap-2 group">
                                SEND MESSAGE
                                <Send className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" size={18} />
                            </button>
                        </form>
                    </motion.div>

                    {/* Info Side */}
                    <div className="flex-1 space-y-8">
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            viewport={{ once: true }}
                            className="glass p-8 rounded-3xl border border-white/10"
                        >
                            <h3 className="text-xl font-bold mb-6 italic">GIVE US A CALL OR MAIL ANYTIME!</h3>
                            <div className="space-y-6">
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary"><Phone size={20} /></div>
                                    <div>
                                        <div className="text-[10px] uppercase font-bold text-white/30">Call Us</div>
                                        <div className="text-sm font-bold">+1 636-875-2882</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary"><Mail size={20} /></div>
                                    <div>
                                        <div className="text-[10px] uppercase font-bold text-white/30">Email Us</div>
                                        <div className="text-sm font-bold">info@snapproav.com</div>
                                    </div>
                                </div>
                                <div className="flex items-center gap-4">
                                    <div className="w-10 h-10 rounded-xl bg-primary/20 flex items-center justify-center text-primary"><MapPin size={20} /></div>
                                    <div>
                                        <div className="text-[10px] uppercase font-bold text-white/30">Main Office</div>
                                        <div className="text-sm font-bold">Missouri, USA</div>
                                    </div>
                                </div>
                            </div>
                        </motion.div>

                        {/* Map Placeholder */}
                        <motion.div
                            initial={{ opacity: 0, x: 30 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ delay: 0.1 }}
                            viewport={{ once: true }}
                            className="aspect-video bg-white/5 rounded-3xl border border-white/10 overflow-hidden relative group"
                        >
                            <div className="absolute inset-0 bg-[url('https://api.mapbox.com/styles/v1/mapbox/dark-v11/static/-90.2,38.6,10/800x450?access_token=pk.xxx')] bg-cover opacity-50 group-hover:scale-110 transition-transform duration-1000" />
                            <div className="absolute inset-0 flex items-center justify-center">
                                <div className="w-4 h-4 rounded-full bg-primary glow-purple animate-ping" />
                            </div>
                        </motion.div>
                    </div>
                </div>
            </section>

            {/* FAQ Section */}
            <section className="py-32 max-w-4xl mx-auto px-6">
                <h2 className="text-3xl font-black mb-12 text-center uppercase tracking-widest">Frequently Asked Questions</h2>
                <div className="space-y-4">
                    {faqs.map((faq, i) => (
                        <motion.details
                            key={i}
                            initial={{ opacity: 0, y: 10 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.1 }}
                            viewport={{ once: true }}
                            className="glass rounded-2xl border border-white/5 group open:border-primary/30 transition-all"
                        >
                            <summary className="flex items-center justify-between p-6 cursor-pointer font-bold list-none">
                                {faq.q}
                                <ChevronDown className="group-open:rotate-180 transition-transform text-primary" />
                            </summary>
                            <div className="px-6 pb-6 text-white/60 leading-relaxed italic">
                                {faq.a}
                            </div>
                        </motion.details>
                    ))}
                </div>
            </section>
        </div>
    );
}
