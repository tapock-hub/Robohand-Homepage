import React from "react";
import { Wrench, Compass, Github, Linkedin, Mail } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import alisherPhoto from "@/assets/alisher.jpeg";
import nazarPhoto from "@/assets/nazar.jpeg";

const authors = [
    {
        name: "Nazar",
        role: "Lead Engineer",
        icon: Wrench,
        bio: "Hardware assembly, Arduino circuitry, soldering, and mechanical troubleshooting. Nazar owns the physical build: from sourcing servos and crimping connectors, to root-causing flickering signal lines at 3 a.m. before a deadline.",
        skills: [
            "Arduino C++",
            "Soldering / SMD",
            "Servo Tuning",
            "Power Electronics",
            "Mechanical Debugging",
        ],
        accent: "#ff5e00",
        testid: "author-nazar-card",
        photo: nazarPhoto,
    },
    {
        name: "Alisher",
        role: "Lead Designer",
        icon: Compass,
        bio: "2D and 3D blueprints for laser cutting, visual identity, and ergonomic design. Alisher translates engineering constraints into shapes you can actually hold — drafting every panel in CAD and obsessing over finger anatomy.",
        skills: [
            "Fusion 360 / CAD",
            "Laser-Cut Layouts",
            "Industrial Design",
            "Brand Identity",
            "Ergonomics",
        ],
        accent: "#00f3ff",
        testid: "author-alisher-card",
        photo: alisherPhoto,
    },
];

const Authors = () => {
    return (
        <section
            id="authors"
            data-testid="authors-section"
            className="relative py-24 lg:py-32 bg-[#070707]"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="grid lg:grid-cols-12 gap-10 mb-16">
                    <div className="lg:col-span-5">
                        <p
                            className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f3ff] mb-4"
                            data-aos="fade-up"
                        >
                            // The Builders
                        </p>
                        <h2
                            className="font-display font-black uppercase tracking-tight text-4xl md:text-5xl leading-[0.95]"
                            data-aos="fade-up"
                            data-aos-delay="100"
                        >
                            Two<br />
                            Engineers.<br />
                            <span className="text-[#ff5e00]">One Hand.</span>
                        </h2>
                    </div>
                    <div className="lg:col-span-6 lg:col-start-7">
                        <p
                            className="text-base md:text-lg text-[#a3a3a3] leading-relaxed border-l-4 border-[#00f3ff] pl-6"
                            data-aos="fade-up"
                            data-aos-delay="200"
                        >
                            RoboHand is the result of a tight collaboration
                            between a hardware engineer and an industrial
                            designer. Every screw, every line of code and every
                            laser-cut curve was reviewed by both — because good
                            engineering is built by good teams.
                        </p>
                    </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                    {authors.map((a, i) => (
                        <article
                            key={a.name}
                            data-testid={a.testid}
                            data-aos="fade-up"
                            data-aos-delay={i * 150}
                            className="group relative bg-[#0a0a0a] border border-white/10 hover:border-white/20 transition-colors"
                        >
                            <div className="grid grid-cols-5 gap-0">
                                <div className="col-span-2 relative">
                                    {/*
                                      🔧 REPLACE WITH AUTHOR PHOTO:
                                        <img src="YOUR_IMAGE.jpg"
                                             alt="{a.name}"
                                             className="w-full h-full object-cover" />
                                    */}
                                    {a.photo ? (
                                        <img
                                            src={a.photo}
                                            alt={`${a.name} — ${a.role}`}
                                            data-testid={`${a.testid}-photo`}
                                            className="w-full h-full min-h-[280px] object-cover grayscale-[15%] contrast-110"
                                        />
                                    ) : (
                                        <ImagePlaceholder
                                            testid={`${a.testid}-photo`}
                                            label={`${a.name} — Portrait`}
                                            className="w-full h-full min-h-[280px]"
                                        />
                                    )}
                                    <div
                                        className="absolute top-3 left-3 px-2.5 py-1 font-mono text-[10px] tracking-[0.3em]"
                                        style={{
                                            color: a.accent,
                                            borderColor: `${a.accent}55`,
                                            borderWidth: 1,
                                            background: "#050505",
                                        }}
                                    >
                                        0{i + 1} / TEAM
                                    </div>
                                </div>
                                <div className="col-span-3 p-6 md:p-8 flex flex-col justify-between">
                                    <div>
                                        <div className="flex items-center gap-3 mb-4">
                                            <div
                                                className="w-9 h-9 grid place-items-center border"
                                                style={{
                                                    color: a.accent,
                                                    borderColor: `${a.accent}55`,
                                                }}
                                            >
                                                <a.icon size={16} />
                                            </div>
                                            <div className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#737373]">
                                                {a.role}
                                            </div>
                                        </div>
                                        <h3 className="font-display font-black uppercase tracking-tight text-3xl md:text-4xl mb-4">
                                            {a.name}
                                        </h3>
                                        <p className="text-sm text-[#a3a3a3] leading-relaxed mb-6">
                                            {a.bio}
                                        </p>
                                        <ul className="flex flex-wrap gap-2">
                                            {a.skills.map((s) => (
                                                <li
                                                    key={s}
                                                    className="px-3 py-1 border border-white/10 text-[10px] uppercase tracking-[0.2em] text-[#a3a3a3] font-mono"
                                                >
                                                    {s}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>
                                    <div className="mt-6 flex items-center gap-3">
                                        {[Github, Linkedin, Mail].map(
                                            (Icon, idx) => (
                                                <a
                                                    key={idx}
                                                    href="#"
                                                    onClick={(e) =>
                                                        e.preventDefault()
                                                    }
                                                    aria-label="social link"
                                                    data-testid={`${a.testid}-social-${idx}`}
                                                    className="w-9 h-9 grid place-items-center border border-white/10 text-[#a3a3a3] hover:text-white hover:border-white/30 transition-colors"
                                                >
                                                    <Icon size={14} />
                                                </a>
                                            )
                                        )}
                                    </div>
                                </div>
                            </div>
                        </article>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Authors;
