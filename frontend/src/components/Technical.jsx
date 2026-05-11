import React from "react";
import {
    Cpu,
    Code2,
    Volume2,
    Power,
    Layers,
    Shuffle,
    Activity,
    CircuitBoard,
} from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";

const functional = [
    {
        icon: Shuffle,
        title: "Random Gesture Generation",
        body: "On every round, the firmware seeds Arduino's pseudo-random generator from a floating analog pin and selects one of three poses with uniform distribution.",
    },
    {
        icon: Activity,
        title: "Synchronized Finger Movement",
        body: "Both high-torque servos sweep in parallel within a 200 ms window so all five fingers reach their target angle simultaneously — no visual lag, no flutter.",
    },
    {
        icon: Power,
        title: "Start Button Trigger",
        body: "A dedicated debounced push-button kicks off each round. Polling rate: 50 Hz. False-trigger rate: 0%.",
    },
    {
        icon: Volume2,
        title: "Audio Countdown Buzzer",
        body: "A piezo buzzer plays a 3-2-1 tone sequence at 1 second intervals, giving the human player a fair, repeatable cue before the gesture commits.",
    },
    {
        icon: Power,
        title: "Master ON / OFF Switch",
        body: "A panel-mounted SPST toggle physically cuts power to the servo rail — a critical safety feature for any actuator-driven hardware.",
    },
];

const stack = [
    {
        icon: Code2,
        label: "Firmware",
        title: "C++ (Arduino Sketch)",
        sub: "Single .ino file, ~180 lines, fully commented for academic review.",
    },
    {
        icon: Cpu,
        label: "Library",
        title: "Servo.h",
        sub: "Standard Arduino PWM servo abstraction. No hidden dependencies.",
    },
    {
        icon: Layers,
        label: "Frame",
        title: "Laser-Cut Plywood",
        sub: "4 mm birch ply, CNC-cut in a single pass for sub-millimeter tolerance.",
    },
    {
        icon: Activity,
        label: "Actuators",
        title: "2× High-Torque Servos",
        sub: "MG996R class, ~10 kg·cm at 6 V. One per coupled finger-pair.",
    },
    {
        icon: CircuitBoard,
        label: "Return Force",
        title: "Metal Tension Springs",
        sub: "Replaced rubber bands in v3.0 — consistent fatigue life over 10⁴ cycles.",
    },
];

const Technical = () => {
    return (
        <section
            id="tech"
            data-testid="technical-section"
            className="relative py-24 lg:py-32 bg-[#070707]"
        >
            <div className="absolute inset-0 cyber-grid opacity-40" />
            <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
                <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
                    <div>
                        <p
                            className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f3ff] mb-4"
                            data-aos="fade-up"
                        >
                            // Specification Sheet
                        </p>
                        <h2
                            className="font-display font-black uppercase tracking-tight text-4xl md:text-5xl leading-[0.95] max-w-2xl"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            Functional &<br />
                            <span className="text-[#ff5e00]">Technical</span>{" "}
                            Requirements.
                        </h2>
                    </div>
                    <p
                        className="font-mono text-xs uppercase tracking-[0.25em] text-[#737373] md:text-right"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        DOC-REF · RH-SPEC-03 / 2025
                    </p>
                </div>

                {/* Functional bento */}
                <div
                    className="grid grid-cols-1 md:grid-cols-3 gap-px bg-white/10 border border-white/10 mb-16"
                    data-testid="functional-grid"
                >
                    {functional.map((f, i) => {
                        const span =
                            i === 0
                                ? "md:col-span-2 md:row-span-2"
                                : "md:col-span-1";
                        return (
                            <div
                                key={i}
                                data-aos="fade-up"
                                data-aos-delay={i * 80}
                                className={`${span} group bg-[#0a0a0a] p-8 hover:bg-[#0d0d0d] transition-colors flex flex-col justify-between min-h-[180px]`}
                            >
                                <f.icon
                                    size={28}
                                    className="text-[#00f3ff] mb-6"
                                />
                                <div>
                                    <h3 className="font-display font-bold uppercase tracking-tight text-lg md:text-xl mb-2">
                                        {f.title}
                                    </h3>
                                    <p className="text-sm text-[#a3a3a3] leading-relaxed">
                                        {f.body}
                                    </p>
                                </div>
                                <div className="mt-6 font-mono text-[10px] tracking-[0.3em] text-[#737373]">
                                    F.0{i + 1}
                                </div>
                            </div>
                        );
                    })}
                </div>

                {/* Tech stack row with circuit photo */}
                <div className="grid lg:grid-cols-12 gap-10 items-stretch">
                    <div
                        className="lg:col-span-5 relative"
                        data-aos="fade-right"
                    >
                        {/*
                          🔧 REPLACE WITH YOUR REAL PHOTO of the wired Arduino
                          board / circuit. Example:
                            <img src="YOUR_IMAGE.jpg" alt="Arduino circuit"
                                 className="w-full h-full object-cover" />
                        */}
                        <ImagePlaceholder
                            testid="tech-circuit-placeholder"
                            label="Arduino + Servo Wiring Macro Shot"
                            className="w-full h-full min-h-[420px]"
                        />
                        <div className="absolute top-4 left-4 bg-[#050505] border border-[#ff5e00]/50 px-3 py-1.5 font-mono text-[10px] tracking-[0.3em] text-[#ff5e00]">
                            CIRCUIT · LIVE
                        </div>
                    </div>

                    <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-px bg-white/10 border border-white/10">
                        {stack.map((s, i) => (
                            <div
                                key={i}
                                data-aos="fade-up"
                                data-aos-delay={i * 60}
                                data-testid={`tech-stack-item-${i + 1}`}
                                className={`bg-[#0a0a0a] p-6 group hover:bg-[#0d0d0d] transition-colors ${
                                    i === 0 ? "sm:col-span-2" : ""
                                }`}
                            >
                                <div className="flex items-start gap-4">
                                    <div className="w-10 h-10 grid place-items-center border border-[#ff5e00]/40 text-[#ff5e00] shrink-0">
                                        <s.icon size={18} />
                                    </div>
                                    <div className="flex-1">
                                        <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#737373] mb-1">
                                            {s.label}
                                        </div>
                                        <div className="font-display font-bold uppercase tracking-tight text-base md:text-lg">
                                            {s.title}
                                        </div>
                                        <div className="text-xs md:text-sm text-[#a3a3a3] mt-1 leading-relaxed">
                                            {s.sub}
                                        </div>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                {/* Buzzer waveform decoration */}
                <div
                    className="mt-12 flex items-end gap-1 h-10"
                    aria-hidden="true"
                    data-aos="fade-up"
                >
                    {Array.from({ length: 48 }).map((_, i) => (
                        <div
                            key={i}
                            className="bar-wave w-1 bg-[#00f3ff]/40"
                            style={{
                                height: `${20 + ((i * 13) % 80)}%`,
                                animationDelay: `${i * 60}ms`,
                            }}
                        />
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Technical;
