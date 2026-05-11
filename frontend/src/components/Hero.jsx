import React from "react";
import { ArrowRight, Cpu, Zap, Hand } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

const Hero = () => {
    return (
        <section
            id="top"
            data-testid="hero-section"
            className="relative min-h-[100vh] flex items-end overflow-hidden bg-[#050505] pt-24 pb-12"
        >
            {/* Background grid */}
            <div className="absolute inset-0 cyber-grid opacity-60" />
            <div className="absolute inset-0 scanline opacity-50" />
            {/* Vignette */}
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_0%,#050505_75%)]" />
            {/* Glow blobs */}
            <div className="absolute -top-32 -left-32 w-[480px] h-[480px] rounded-full bg-[#ff5e00]/10 blur-[120px]" />
            <div className="absolute bottom-0 right-0 w-[520px] h-[520px] rounded-full bg-[#00f3ff]/10 blur-[140px]" />

            <div className="relative max-w-7xl mx-auto px-6 lg:px-10 w-full">
                {/* Top status row */}
                <div
                    className="flex flex-wrap items-center gap-3 mb-10 font-mono text-[10px] uppercase tracking-[0.3em] text-[#737373]"
                    data-aos="fade-down"
                >
                    <span className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-[#00f3ff] pulse-node" />
                        SYS.ONLINE
                    </span>
                    <span className="text-[#1f1f1f]">|</span>
                    <span>BUILD #v3.0 — PLYWOOD</span>
                    <span className="text-[#1f1f1f]">|</span>
                    <span>5 FINGERS / 2 SERVOS</span>
                    <span className="text-[#1f1f1f]">|</span>
                    <span className="text-[#ff5e00]">FUNDING OPEN</span>
                </div>

                <div className="grid lg:grid-cols-12 gap-10 lg:gap-16 items-end">
                    {/* Left text block */}
                    <div className="lg:col-span-7">
                        <div
                            className="inline-flex items-center gap-3 border border-white/10 px-4 py-2 mb-8"
                            data-aos="fade-up"
                        >
                            <span className="font-mono text-[10px] tracking-[0.3em] text-[#00f3ff]">
                                AN ENGINEERING THESIS PROJECT
                            </span>
                        </div>

                        <h1
                            className="font-display font-black tracking-tighter uppercase leading-[0.88] text-5xl sm:text-6xl md:text-7xl lg:text-8xl"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            Beat<br />
                            <span className="text-[#ff5e00]">The</span>{" "}
                            <span className="relative inline-block">
                                Machine
                                <span className="absolute -bottom-2 left-0 h-1 w-full bg-[#00f3ff]" />
                            </span>
                            .
                        </h1>

                        <p
                            className="mt-8 max-w-xl text-base md:text-lg leading-relaxed text-[#a3a3a3]"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            A high-precision, laser-cut robotic hand powered by
                            Arduino logic. RoboHand challenges you to a classic
                            duel of <span className="text-white">Rock</span>,{" "}
                            <span className="text-white">Paper</span>,{" "}
                            <span className="text-white">Scissors</span> — built
                            entirely from open hardware, mechanical linkages and
                            uncompromising engineering discipline.
                        </p>

                        <div
                            className="mt-10 flex flex-wrap items-center gap-4"
                            data-aos="fade-up"
                            data-aos-delay="300"
                        >
                            <a
                                id="support"
                                href="#support-cta"
                                data-testid="hero-support-button"
                                className="group inline-flex items-center gap-3 bg-[#ff5e00] hover:bg-[#e05300] text-white font-bold uppercase tracking-[0.18em] text-sm px-8 py-5 transition-all hover:translate-x-1"
                            >
                                Support Our Research
                                <ArrowRight
                                    size={18}
                                    className="transition-transform group-hover:translate-x-1"
                                />
                            </a>
                            <a
                                href="#overview"
                                data-testid="hero-learn-more-button"
                                className="inline-flex items-center gap-3 border border-[#00f3ff]/40 text-[#00f3ff] hover:bg-[#00f3ff]/10 font-bold uppercase tracking-[0.18em] text-sm px-8 py-5 transition-colors"
                            >
                                Read The Thesis
                            </a>
                        </div>

                        {/* Stat strip */}
                        <div
                            className="mt-14 grid grid-cols-3 gap-px bg-white/5 border border-white/10"
                            data-aos="fade-up"
                            data-aos-delay="400"
                        >
                            {[
                                { icon: Hand, k: "5", v: "Articulated Fingers" },
                                { icon: Cpu, k: "1×", v: "ATmega328P MCU" },
                                { icon: Zap, k: "2×", v: "High-Torque Servos" },
                            ].map((s, i) => (
                                <div
                                    key={i}
                                    className="bg-[#0a0a0a] px-5 py-6 flex items-center gap-4"
                                >
                                    <s.icon
                                        size={22}
                                        className="text-[#00f3ff] shrink-0"
                                    />
                                    <div>
                                        <div className="font-display text-2xl font-black">
                                            {s.k}
                                        </div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#737373]">
                                            {s.v}
                                        </div>
                                    </div>
                                </div>
                            ))}
                        </div>
                    </div>

                    {/* Right hero image */}
                    <div
                        className="lg:col-span-5"
                        data-aos="fade-left"
                        data-aos-delay="200"
                    >
                        {/*
                          🔧 REPLACE THE PLACEHOLDER BELOW WITH YOUR HERO PHOTO.
                          Suggested: a clean shot of the final plywood RoboHand
                          model on a dark background.
                          Example:
                            <img
                              src="YOUR_IMAGE.jpg"
                              alt="RoboHand final plywood prototype"
                              className="w-full aspect-[4/5] object-cover"
                            />
                        */}
                        <div className="relative">
                            <div className="absolute -inset-3 border border-[#ff5e00]/40" />
                            <ImagePlaceholder
                                testid="hero-image-placeholder"
                                label="Final Plywood RoboHand — Hero Shot"
                                className="w-full aspect-[4/5]"
                            />
                            <div className="absolute -bottom-4 -right-4 bg-[#050505] border border-[#00f3ff]/40 px-4 py-2 font-mono text-[10px] tracking-[0.3em] text-[#00f3ff]">
                                MODEL.v3 / PLYWOOD
                            </div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Bottom marquee */}
            <div className="absolute bottom-0 inset-x-0 border-t border-white/10 bg-[#050505]/80 backdrop-blur-sm overflow-hidden">
                <div className="flex marquee-track whitespace-nowrap py-3 font-mono text-[11px] uppercase tracking-[0.3em] text-[#737373]">
                    {Array.from({ length: 2 }).map((_, idx) => (
                        <div key={idx} className="flex shrink-0">
                            {[
                                "ARDUINO UNO R3",
                                "SERVO.H",
                                "LASER-CUT PLYWOOD",
                                "STEEL TENSION SPRINGS",
                                "MECHANICAL LINKAGE",
                                "C++ EMBEDDED",
                                "OPEN HARDWARE",
                                "MADE FOR EDUCATION",
                            ].map((t, i) => (
                                <span key={i} className="px-8">
                                    <span className="text-[#ff5e00]">▸</span>{" "}
                                    {t}
                                </span>
                            ))}
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Hero;
