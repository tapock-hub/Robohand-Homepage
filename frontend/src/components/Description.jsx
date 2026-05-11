import React from "react";
import { Lightbulb, AlertTriangle, Target, Wrench } from "lucide-react";

const blocks = [
    {
        icon: Lightbulb,
        tag: "01 / WHAT IT IS",
        title: "An Interactive Robotic Manipulator",
        body: "RoboHand is a fully autonomous, five-fingered robotic hand that plays Rock-Paper-Scissors against a human opponent. After a synchronized audio countdown, it selects one of three gestures at random, then drives its mechanical fingers into the corresponding pose with millisecond-level precision.",
    },
    {
        icon: AlertTriangle,
        tag: "02 / THE PROBLEM",
        title: "Robotics Education Is Locked Behind Walls",
        body: "Industrial-grade robotic hands cost thousands of dollars and remain inaccessible to most students, classrooms and tinkerers. The barrier isn't intelligence — it's hardware affordability. RoboHand demonstrates that meaningful human-robot interaction can be built from open, accessible components.",
    },
    {
        icon: Target,
        tag: "03 / WHY IT MATTERS",
        title: "A Prototype Foundation, Not A Toy",
        body: "Beyond the playful interaction, RoboHand serves as a foundational reference design for low-cost upper-limb prosthetics and STEM robotics curricula. Every mechanical and software choice is documented, modular and free to replicate by other engineering students worldwide.",
    },
    {
        icon: Wrench,
        tag: "04 / WHAT MAKES IT UNIQUE",
        title: "1 Servo. 2 Fingers. Real Mechanical Advantage.",
        body: "Most hobbyist hands use one servo per finger. RoboHand uses a custom mechanical-advantage linkage that couples two fingers to a single high-torque servo — halving the actuator count, the weight, the power draw and the bill of materials, without sacrificing range of motion.",
    },
];

const Description = () => {
    return (
        <section
            id="overview"
            data-testid="description-section"
            className="relative py-24 lg:py-32 bg-[#050505]"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid lg:grid-cols-12 gap-10 mb-16">
                    <div className="lg:col-span-4">
                        <p
                            className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f3ff] mb-4"
                            data-aos="fade-up"
                        >
                            // The Project
                        </p>
                        <h2
                            className="font-display font-black uppercase tracking-tight text-4xl md:text-5xl leading-[0.95]"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            A Hand That<br />
                            <span className="text-[#ff5e00]">Thinks</span> Before<br />
                            It Plays.
                        </h2>
                    </div>
                    <div className="lg:col-span-7 lg:col-start-6">
                        <p
                            className="text-base md:text-lg text-[#a3a3a3] leading-relaxed border-l-4 border-[#ff5e00] pl-6"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            RoboHand is more than a Rock-Paper-Scissors player.
                            It is a complete demonstration of embedded systems,
                            mechanical design and human-robot interaction —
                            engineered from raw plywood, servos and a single
                            microcontroller. Below, we break down the
                            engineering reasoning behind each design decision.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-px bg-white/10 border border-white/10">
                    {blocks.map((b, i) => (
                        <div
                            key={i}
                            data-testid={`description-block-${i + 1}`}
                            data-aos="fade-up"
                            data-aos-delay={i * 100}
                            className="group relative bg-[#0a0a0a] p-8 md:p-10 hover:bg-[#0d0d0d] transition-colors"
                        >
                            <div className="flex items-start justify-between mb-6">
                                <div className="w-12 h-12 grid place-items-center border border-[#00f3ff]/30 text-[#00f3ff] group-hover:bg-[#00f3ff]/10 transition-colors">
                                    <b.icon size={20} />
                                </div>
                                <span className="font-mono text-[10px] tracking-[0.3em] text-[#737373]">
                                    {b.tag}
                                </span>
                            </div>
                            <h3 className="font-display font-bold uppercase tracking-tight text-xl md:text-2xl mb-4 leading-tight">
                                {b.title}
                            </h3>
                            <p className="text-sm md:text-base text-[#a3a3a3] leading-relaxed">
                                {b.body}
                            </p>
                            <div className="absolute bottom-0 left-0 h-px w-0 bg-[#ff5e00] group-hover:w-full transition-all duration-500" />
                        </div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Description;
