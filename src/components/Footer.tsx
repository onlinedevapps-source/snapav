import Link from "next/link";
import { Facebook, Instagram, Linkedin, Twitter, Mail, Phone, MapPin } from "lucide-react";

const footerLinks = {
    Solutions: [
        { name: "Smart Home", href: "/services" },
        { name: "Audio Visual", href: "/services" },
        { name: "Home Theater", href: "/services" },
        { name: "Security", href: "/services" },
    ],
    Company: [
        { name: "About Us", href: "/about" },
        { name: "Our Process", href: "/about" },
        { name: "Portfolio", href: "/portfolio" },
        { name: "Reviews", href: "/" },
    ],
    Legal: [
        { name: "Term of Service", href: "#" },
        { name: "Privacy Policy", href: "#" },
        { name: "Cookie Policy", href: "#" },
    ],
};

const socialLinks = [
    { name: "Facebook", icon: Facebook, href: "#" },
    { name: "Twitter", icon: Twitter, href: "#" },
    { name: "Instagram", icon: Instagram, href: "#" },
    { name: "LinkedIn", icon: Linkedin, href: "#" },
];

export default function Footer() {
    return (
        <footer className="relative bg-transparent border-t border-white/5 pt-20 pb-10 font-modern">
            {/* Glow Effect */}
            <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-24 bg-primary/10 blur-[100px] pointer-events-none" />

            <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-12">
                {/* Brand Column */}
                <div className="lg:col-span-2 space-y-6">
                    <Link href="/" className="flex items-center gap-2">
                        <div className="w-8 h-8 rounded-full bg-gradient-to-tr from-primary to-accent" />
                        <span className="text-2xl font-bold tracking-tighter">
                            Snap<span className="text-primary">Pro</span>
                        </span>
                    </Link>
                    <p className="text-white/40 text-[10px] uppercase tracking-wider leading-relaxed max-w-sm">
                        Designing and delivering world-class home automation and AV solutions that redefine how you live, work, and play since 2017.
                    </p>
                    <div className="flex items-center gap-4">
                        {socialLinks.map((social) => (
                            <Link
                                key={social.name}
                                href={social.href}
                                className="w-10 h-10 rounded-full glass flex items-center justify-center text-white/60 hover:text-white hover:bg-primary/20 transition-all border border-white/5"
                            >
                                <social.icon size={18} />
                            </Link>
                        ))}
                    </div>
                </div>

                {/* Links Columns */}
                {Object.entries(footerLinks).map(([title, links]) => (
                    <div key={title} className="space-y-6">
                        <h4 className="text-sm font-bold uppercase tracking-widest text-primary">
                            {title}
                        </h4>
                        <ul className="space-y-4">
                            {links.map((link) => (
                                <li key={link.name}>
                                    <Link
                                        href={link.href}
                                        className="text-white/60 hover:text-white transition-colors text-sm"
                                    >
                                        {link.name}
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>

            {/* Contact Bar */}
            <div className="max-w-7xl mx-auto px-6 mt-20 pt-8 border-t border-white/5 flex flex-col md:flex-row justify-between items-center gap-6">
                <div className="flex flex-col md:flex-row items-center gap-8">
                    <div className="flex items-center gap-2 text-white/50 text-xs">
                        <Mail size={14} className="text-primary" />
                        <span>info@snapproav.com</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50 text-xs">
                        <Phone size={14} className="text-primary" />
                        <span>+1 636-875-2882</span>
                    </div>
                    <div className="flex items-center gap-2 text-white/50 text-xs">
                        <MapPin size={14} className="text-primary" />
                        <span>Missouri, USA</span>
                    </div>
                </div>
                <p className="text-white/30 text-[10px] uppercase tracking-[0.2em]">
                    &copy; 2025 SnapPro AV. All Rights Reserved.
                </p>
            </div>
        </footer>
    );
}
