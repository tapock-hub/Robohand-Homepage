import React from "react";
import { Camera, Monitor, Wifi, Brain } from "lucide-react";

const items = [
    {
        icon: Camera,
        tag: "MILESTONE / 04",
        title: "Computer Vision Gesture Recognition",
        body: "Integrate a small camera module (ESP32-CAM or Raspberry Pi Camera v2) and a lightweight CNN to recognize the human player's hand gesture in real time — moving RoboHand from random play to true reactive AI.",
        status: "PLANNED",
    },
    {
        icon: Monitor,
        tag: "MILESTONE / 05",
        title: "LCD Scoring System",
        body: "Add a 16×2 character LCD (or small OLED) on the front panel to track wins, losses and ties across a session. Persistent score memory via the ATmega328P's onboard EEPROM.",
        status: "PLANNED",
    },
    {
        icon: Brain,
        tag: "MILESTONE / 06",
        title: "Adaptive Play Algorithm",
        body: "Once gesture recognition is online, replace pure-random selection with a Markov-chain predictor that learns the human opponent's bias from the last N rounds. Honest stretch goal.",
        status: "STRETCH",
    },
    {
        icon: Wifi,
        tag: "MILESTONE / 07",
        title: "Wireless Telemetry",
        body: "Stream round-by-round telemetry (latency, servo current, outcome) to a Wi-Fi dashboard for classroom demos and live data-science exercises.",
        status: "STRETCH",
    },
];

const Roadmap = () => {
    return (
        <section
            id="roadmap"
            data-testid="roadmap-section"
            className="relative py-24 lg:py-32 bg-[#050505]"
        >
            <div className="absolute inset-0 cyber-grid opacity-30" />
            <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-6 mb-16">
                    <div>
                        <p
                            className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f3ff] mb-4"
                            data-aos="fade-up"
                        >
                            // What Comes Next
                        </p>
                        <h2
                            className="font-display font-black uppercase tracking-tight text-4xl md:text-5xl leading-[0.95] max-w-2xl"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            Future<br />
                            <span className="text-[#ff5e00]">Roadmap.</span>
                        </h2>
                    </div>
                    <div
                        className="font-mono text-[11px] uppercase tracking-[0.25em] text-[#737373] max-w-md md:text-right"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        RoboHand v3.0 is shipped, documented and open. Below is
                        what we want to build next — with your support.
                    </div>
                </div>

                {/* Terminal style block */}
                <div
                    className="border border-white/10 bg-[#0a0a0a]"
                    data-aos="fade-up"
                >
                    <div className="flex items-center gap-3 px-5 py-3 border-b border-white/10 bg-black/60">
                        <div className="flex gap-1.5">
                            <span className="w-2.5 h-2.5 rounded-full bg-[#ff5e00]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#737373]" />
                            <span className="w-2.5 h-2.5 rounded-full bg-[#00f3ff]" />
                        </div>
                        <span className="font-mono text-[10px] tracking-[0.3em] text-[#737373]">
                            robohand@dev:~/roadmap.md
                        </span>
                    </div>
                    <div className="grid md:grid-cols-2 gap-px bg-white/10">
                        {items.map((it, i) => (
                            <div
                                key={i}
                                data-testid={`roadmap-item-${i + 1}`}
                                data-aos="fade-up"
                                data-aos-delay={i * 100}
                                className="bg-[#0a0a0a] p-6 md:p-8 group hover:bg-[#0d0d0d] transition-colors"
                            >
                                <div className="flex items-center justify-between mb-5">
                                    <div className="w-11 h-11 grid place-items-center border border-[#00f3ff]/30 text-[#00f3ff]">
                                        <it.icon size={18} />
                                    </div>
                                    <span
                                        className={`font-mono text-[10px] tracking-[0.3em] px-2.5 py-1 border ${
                                            it.status === "PLANNED"
                                                ? "text-[#ff5e00] border-[#ff5e00]/40"
                                                : "text-[#00f3ff] border-[#00f3ff]/40"
                                        }`}
                                    >
                                        {it.status}
                                    </span>
                                </div>
                                <div className="font-mono text-[10px] tracking-[0.3em] text-[#737373] mb-2">
                                    {it.tag}
                                </div>
                                <h3 className="font-display font-bold uppercase tracking-tight text-xl md:text-2xl mb-4">
                                    {it.title}
                                </h3>
                                <p className="text-sm text-[#a3a3a3] leading-relaxed">
                                    <span className="text-[#ff5e00] font-mono">
                                        ${" "}
                                    </span>
                                    {it.body}
                                </p>
                            </div>
                        ))}
                    </div>
                </div>

                {/* CTA banner */}
                <div
                    id="support-cta"
                    data-testid="support-cta"
                    className="mt-16 relative overflow-hidden border border-[#ff5e00]/40 bg-gradient-to-br from-[#0a0a0a] to-[#1a0a00]"
                    data-aos="fade-up"
                >
                    <div className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#ff5e00]/10 blur-[100px]" />
                    <div className="relative p-10 md:p-14 grid lg:grid-cols-12 gap-8 items-center">
                        <div className="lg:col-span-8">
                            <p className="font-mono text-[10px] tracking-[0.3em] text-[#00f3ff] mb-3">
                                // FUNDING IS LIVE
                            </p>
                            <h3 className="font-display font-black uppercase tracking-tight text-3xl md:text-4xl leading-tight">
                                Help Us Ship<br />
                                <span className="text-[#ff5e00]">
                                    The Next Iteration.
                                </span>
                            </h3>
                            <p className="mt-4 text-sm md:text-base text-[#a3a3a3] max-w-xl">
                                Every contribution funds the camera modules,
                                LCDs and laser time required to take RoboHand
                                from a thesis prototype to a classroom-ready
                                kit.
                            </p>
                        </div>
                        <div className="lg:col-span-4 flex lg:justify-end">
                            <a
                                href="#"
                                data-testid="footer-support-button"
                                className="inline-flex items-center gap-3 bg-[#ff5e00] hover:bg-[#e05300] text-white font-bold uppercase tracking-[0.18em] text-sm px-8 py-5 transition-colors"
                            >
                                Back The Project →
                            </a>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Roadmap;
