import React, { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
    { href: "#overview", label: "Overview" },
    { href: "#tech", label: "Tech Stack" },
    { href: "#timeline", label: "Evolution" },
    { href: "#authors", label: "Authors" },
    { href: "#roadmap", label: "Roadmap" },
];

const Navbar = () => {
    const [scrolled, setScrolled] = useState(false);
    const [open, setOpen] = useState(false);

    useEffect(() => {
        const handler = () => setScrolled(window.scrollY > 24);
        window.addEventListener("scroll", handler);
        return () => window.removeEventListener("scroll", handler);
    }, []);

    return (
        <header
            data-testid="site-navbar"
            className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
                scrolled
                    ? "backdrop-blur-xl bg-black/70 border-b border-white/10"
                    : "bg-transparent"
            }`}
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 h-16 flex items-center justify-between">
                <a
                    href="#top"
                    data-testid="navbar-logo"
                    className="flex items-center gap-2 group"
                >
                    <span className="w-8 h-8 grid place-items-center bg-[#ff5e00] text-black font-display font-black text-sm">
                        R
                    </span>
                    <span className="font-display font-extrabold tracking-[0.18em] text-sm">
                        ROBO<span className="text-[#ff5e00]">HAND</span>
                        <span className="text-[#00f3ff]">/</span>
                        <span className="text-[#737373]">v3.0</span>
                    </span>
                </a>

                <nav className="hidden md:flex items-center gap-8">
                    {links.map((l) => (
                        <a
                            key={l.href}
                            href={l.href}
                            data-testid={`navbar-link-${l.label.toLowerCase()}`}
                            className="text-xs uppercase tracking-[0.2em] text-[#a3a3a3] hover:text-white transition-colors"
                        >
                            {l.label}
                        </a>
                    ))}
                </nav>

                <a
                    href="#support-cta"
                    data-testid="navbar-support-button"
                    className="hidden md:inline-flex items-center gap-2 bg-[#ff5e00] hover:bg-[#e05300] text-white text-xs uppercase font-bold tracking-[0.2em] px-5 py-3 transition-colors"
                >
                    Support →
                </a>

                <button
                    type="button"
                    aria-label="Toggle menu"
                    data-testid="navbar-mobile-toggle"
                    className="md:hidden text-white"
                    onClick={() => setOpen((v) => !v)}
                >
                    {open ? <X size={22} /> : <Menu size={22} />}
                </button>
            </div>

            {open && (
                <div
                    data-testid="navbar-mobile-menu"
                    className="md:hidden border-t border-white/10 bg-black/95 backdrop-blur-xl"
                >
                    <div className="px-6 py-6 flex flex-col gap-4">
                        {links.map((l) => (
                            <a
                                key={l.href}
                                href={l.href}
                                onClick={() => setOpen(false)}
                                className="text-sm uppercase tracking-[0.2em] text-[#a3a3a3] hover:text-white"
                            >
                                {l.label}
                            </a>
                        ))}
                        <a
                            href="#support-cta"
                            onClick={() => setOpen(false)}
                            className="mt-2 inline-flex justify-center bg-[#ff5e00] text-white text-xs uppercase font-bold tracking-[0.2em] px-5 py-3"
                        >
                            Support Our Research
                        </a>
                    </div>
                </div>
            )}
        </header>
    );
};

export default Navbar;
