import React from "react";

const Footer = () => {
    return (
        <footer
            data-testid="site-footer"
            className="relative border-t border-white/10 bg-[#030303]"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10 py-14">
                <div className="grid md:grid-cols-12 gap-10 items-start">
                    <div className="md:col-span-5">
                        <div className="flex items-center gap-2 mb-4">
                            <span className="w-8 h-8 grid place-items-center bg-[#ff5e00] text-black font-display font-black text-sm">
                                R
                            </span>
                            <span className="font-display font-extrabold tracking-[0.18em] text-sm">
                                ROBO<span className="text-[#ff5e00]">HAND</span>
                            </span>
                        </div>
                        <p className="text-sm text-[#a3a3a3] max-w-sm leading-relaxed">
                            An open engineering thesis project — Arduino,
                            plywood, springs, and a stubborn refusal to use
                            five servos when two will do.
                        </p>
                    </div>

                    <div className="md:col-span-3">
                        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#737373] mb-4">
                            // Navigate
                        </div>
                        <ul className="space-y-2 text-sm text-[#a3a3a3]">
                            <li>
                                <a
                                    href="#overview"
                                    className="hover:text-white"
                                >
                                    Overview
                                </a>
                            </li>
                            <li>
                                <a href="#tech" className="hover:text-white">
                                    Tech Stack
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#timeline"
                                    className="hover:text-white"
                                >
                                    Evolution
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#authors"
                                    className="hover:text-white"
                                >
                                    Authors
                                </a>
                            </li>
                            <li>
                                <a
                                    href="#roadmap"
                                    className="hover:text-white"
                                >
                                    Roadmap
                                </a>
                            </li>
                        </ul>
                    </div>

                    <div className="md:col-span-4">
                        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#737373] mb-4">
                            // Project Metadata
                        </div>
                        <dl className="grid grid-cols-2 gap-4 font-mono text-xs">
                            <div>
                                <dt className="text-[#737373] mb-1">
                                    BUILD
                                </dt>
                                <dd className="text-white">v3.0 / FINAL</dd>
                            </div>
                            <div>
                                <dt className="text-[#737373] mb-1">YEAR</dt>
                                <dd className="text-white">2025</dd>
                            </div>
                            <div>
                                <dt className="text-[#737373] mb-1">
                                    AUTHORS
                                </dt>
                                <dd className="text-white">Nazar + Alisher</dd>
                            </div>
                            <div>
                                <dt className="text-[#737373] mb-1">
                                    LICENSE
                                </dt>
                                <dd className="text-[#00f3ff]">OPEN HW</dd>
                            </div>
                        </dl>
                    </div>
                </div>

                <div className="mt-12 pt-6 border-t border-white/10 flex flex-col md:flex-row items-start md:items-center justify-between gap-3 font-mono text-[10px] uppercase tracking-[0.3em] text-[#737373]">
                    <span>
                        © 2025 ROBOHAND PROJECT · ALL RIGHTS RESERVED
                    </span>
                    <span className="text-[#ff5e00]">
                        BEAT.THE.MACHINE — BUILT WITH ARDUINO & PLYWOOD
                    </span>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
