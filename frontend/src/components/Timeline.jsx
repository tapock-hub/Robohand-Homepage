import React from "react";
import { Quote } from "lucide-react";
import ImagePlaceholder from "./ImagePlaceholder";
import alphaPhoto from "@/assets/alpha.jpeg";
import betaPhoto from "@/assets/beta.jpeg";
import finalHandPhoto from "@/assets/final-hand.jpeg";
import finalInternalsPhoto from "@/assets/final-internals.jpeg";
import sponsorPhoto from "@/assets/sponsor.jpeg";

const SPONSOR = {
    name: "Meruert Tulegenovna",
    role: "Head Coach · Kazakhstan National Team in Rhythmic",
    photo: sponsorPhoto,
};

const stages = [
    {
        version: "v1.0",
        codename: "Alpha",
        title: "The Cardboard Prototype",
        date: "PHASE 01",
        body: "A basic frame built from corrugated cardboard, glued and folded by hand. The circuit was unstable, breadboard-based and prone to disconnects — but it proved the software logic. At this stage we validated the random gesture algorithm, the audio countdown timing and the start-button debouncing. Mechanically primitive; algorithmically already correct.",
        bullets: [
            "Corrugated cardboard chassis",
            "Breadboard wiring, unstable contacts",
            "Software logic validated end-to-end",
        ],
        align: "left",
        photo: alphaPhoto,
        sponsor: {
            verdict: "A Promising Beginning",
            quote: "The RoboHand project is off to a great start. While the use of cardboard may seem rudimentary, it is a classic and effective approach for rapid proof-of-concept testing. Most importantly, you have successfully validated the core logic of the Rock-Paper-Scissors game using the Arduino IDE.",
            critical:
                "The current circuit is highly unstable. To move to the next stage, you must address contact reliability and transition to a more durable frame material — cardboard will not withstand the repetitive mechanical stress from the servos.",
        },
    },
    {
        version: "v2.0",
        codename: "Beta",
        title: "The PVC Upgrade",
        date: "PHASE 02",
        body: "Transitioned the entire frame to lightweight PVC tubing for rigidity and repeatability. Rubber bands provided the per-finger reset tension, and four servos were successfully integrated into the structure. Wiring moved from breadboard to soldered perfboard, eliminating signal drop. The hand could now reliably play 50+ rounds before mechanical fatigue set in.",
        bullets: [
            "Rigid PVC frame, screwed assembly",
            "4 servos integrated, soldered perfboard",
            "Rubber-band return tension — improving fatigue life",
        ],
        align: "right",
        photo: betaPhoto,
        sponsor: {
            verdict: "Significant Engineering Progress",
            quote: "There is significant progress in your engineering approach. Transitioning to a PVC body has greatly improved the structural durability. We were particularly impressed by the creative use of rubber bands for finger tension — a simple, cost-effective solution for returning the fingers to their neutral position.",
            critical:
                "Using 4 separate servos confirmed the functionality, but the system is becoming complex and power-hungry. Aesthetics still need refinement to attract a broader Kickstarter audience. The functional requirements, however, are clearly taking shape.",
        },
    },
    {
        version: "v3.0",
        codename: "Final",
        title: "The Plywood Masterpiece",
        date: "PHASE 03",
        body: "Precision laser-cut from 4 mm birch plywood. Rubber bands were replaced with metal tension springs for consistent return force across 10⁴+ cycles. The actuator count was halved through a custom mechanical-link mechanism: two powerful servos now drive all five fingers through coupled linkages. A panel-mounted SPST toggle provides a professional master power cutoff.",
        bullets: [
            "CNC laser-cut 4 mm birch plywood",
            "Steel tension springs (fatigue-rated)",
            "2 servos → 5 fingers via mechanical linkage",
            "Master ON/OFF safety toggle",
        ],
        align: "left",
        highlight: true,
        photo: finalHandPhoto,
        extraPhoto: finalInternalsPhoto,
        extraLabel: "INTERNALS · v3.0",
        sponsor: {
            verdict: "Ready For Public Launch",
            quote: "This is exactly what we expected to see for the final deliverable. You have performed an outstanding job on both the visual identity and technical optimization.",
            points: [
                {
                    label: "Design",
                    text: "The use of precision laser-cut plywood gives the product a professional 'maker' aesthetic highly valued by the Kickstarter community.",
                },
                {
                    label: "Engineering",
                    text: "Replacing 4 weak servos with 2 high-torque ones through a mechanical linkage is a brilliant move for cost and reliability optimization.",
                },
                {
                    label: "Refinement",
                    text: "Switching from rubber bands to durable steel springs and adding a dedicated power switch makes this a complete, market-ready prototype.",
                },
            ],
            critical:
                "The team, consisting of Nazar (Lead Engineer) and Alisher (Lead Designer), has proven their capability to deliver a high-quality technical product. The project is ready for public launch and support.",
        },
    },
];

const TimelineStage = ({ s, index }) => {
    const isLeft = s.align === "left";
    return (
        <div className="relative">
            <div className="relative grid lg:grid-cols-12 gap-8 lg:gap-16 items-center">
            {/* Node */}
            <div className="hidden lg:block absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 z-20">
                <div
                    className={`w-5 h-5 rounded-full border-2 ${
                        s.highlight
                            ? "bg-[#ff5e00] border-[#ff5e00]"
                            : "bg-[#050505] border-[#00f3ff] pulse-node"
                    }`}
                />
            </div>

            {/* Text */}
            <div
                className={`lg:col-span-6 ${
                    isLeft ? "lg:order-1" : "lg:order-2 lg:pl-10"
                } ${isLeft ? "lg:pr-10 lg:text-right" : "text-left"}`}
                data-aos={isLeft ? "fade-right" : "fade-left"}
                data-testid={`timeline-stage-${s.codename.toLowerCase()}-text`}
            >
                <div
                    className={`inline-flex items-center gap-3 mb-4 ${
                        isLeft ? "lg:flex-row-reverse" : ""
                    }`}
                >
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[#737373]">
                        {s.date}
                    </span>
                    <span className="w-8 h-px bg-[#00f3ff]" />
                    <span className="font-mono text-[10px] tracking-[0.3em] text-[#00f3ff]">
                        {s.version}
                    </span>
                </div>
                <h3 className="font-display font-black uppercase tracking-tight text-3xl md:text-4xl mb-2">
                    {s.codename}
                </h3>
                <h4
                    className={`font-display font-semibold text-lg md:text-xl mb-5 ${
                        s.highlight ? "text-[#ff5e00]" : "text-white/80"
                    }`}
                >
                    {s.title}
                </h4>
                <p className="text-sm md:text-base text-[#a3a3a3] leading-relaxed mb-6">
                    {s.body}
                </p>
                <ul
                    className={`space-y-2 ${
                        isLeft ? "lg:ml-auto lg:max-w-md" : "max-w-md"
                    }`}
                >
                    {s.bullets.map((b, i) => (
                        <li
                            key={i}
                            className={`flex items-start gap-3 text-xs md:text-sm text-[#a3a3a3] ${
                                isLeft ? "lg:flex-row-reverse lg:text-right" : ""
                            }`}
                        >
                            <span className="font-mono text-[#ff5e00] shrink-0">
                                ▸
                            </span>
                            <span>{b}</span>
                        </li>
                    ))}
                </ul>
            </div>

            {/* Image */}
            <div
                className={`lg:col-span-6 ${
                    isLeft ? "lg:order-2" : "lg:order-1"
                }`}
                data-aos={isLeft ? "fade-left" : "fade-right"}
            >
                {/*
                  🔧 REPLACE WITH YOUR PHOTO of the {s.codename} prototype.
                  Example:
                    <img src="YOUR_IMAGE.jpg" alt="{s.title}"
                         className="w-full aspect-[4/3] object-cover" />
                */}
                <div className="relative">
                    <div
                        className={`absolute -inset-2 ${
                            s.highlight
                                ? "border border-[#ff5e00]/40"
                                : "border border-white/10"
                        }`}
                    />
                    {s.photo ? (
                        <img
                            src={s.photo}
                            alt={`${s.codename} prototype — ${s.title}`}
                            data-testid={`timeline-stage-${s.codename.toLowerCase()}-image`}
                            className="w-full aspect-[4/3] object-cover"
                        />
                    ) : (
                        <ImagePlaceholder
                            testid={`timeline-stage-${s.codename.toLowerCase()}-image`}
                            label={`${s.codename} Prototype — ${s.title}`}
                            className="w-full aspect-[4/3]"
                        />
                    )}
                    <div className="absolute top-4 left-4 bg-[#050505] border border-white/20 px-3 py-1.5 font-mono text-[10px] tracking-[0.3em] text-white">
                        {s.version} · {s.codename.toUpperCase()}
                    </div>
                    {s.extraPhoto && (
                        <div
                            className="absolute -bottom-6 -right-6 w-32 sm:w-40 md:w-48 aspect-square border-2 border-[#050505] shadow-2xl"
                            data-testid={`timeline-stage-${s.codename.toLowerCase()}-image-extra`}
                        >
                            <img
                                src={s.extraPhoto}
                                alt={`${s.codename} prototype — internals detail`}
                                className="w-full h-full object-cover"
                            />
                            <div className="absolute top-1.5 left-1.5 bg-[#050505]/90 border border-[#ff5e00]/50 px-2 py-0.5 font-mono text-[9px] tracking-[0.25em] text-[#ff5e00]">
                                {s.extraLabel}
                            </div>
                        </div>
                    )}
                </div>
            </div>
            </div>

            {/* Sponsor feedback block */}
            {s.sponsor && (
                <div
                    className="mt-12 lg:mt-16"
                    data-aos="fade-up"
                    data-testid={`timeline-stage-${s.codename.toLowerCase()}-sponsor`}
                >
                    <div
                        className={`relative border ${
                            s.highlight
                                ? "border-[#ff5e00]/40 bg-gradient-to-br from-[#0d0805] to-[#0a0a0a]"
                                : "border-white/10 bg-[#0a0a0a]"
                        }`}
                    >
                        {/* Side accent bar */}
                        <span
                            className={`absolute left-0 top-0 bottom-0 w-1 ${
                                s.highlight ? "bg-[#ff5e00]" : "bg-[#00f3ff]"
                            }`}
                        />
                        <div className="p-6 md:p-10 grid lg:grid-cols-12 gap-8">
                            {/* Sponsor identity */}
                            <div className="lg:col-span-4">
                                <div className="font-mono text-[10px] tracking-[0.3em] text-[#737373] mb-4">
                                    // SPONSOR FEEDBACK
                                </div>
                                <div className="flex items-start gap-4 mb-4">
                                    <div className="relative shrink-0">
                                        <img
                                            src={SPONSOR.photo}
                                            alt={`${SPONSOR.name} — sponsor`}
                                            data-testid={`timeline-stage-${s.codename.toLowerCase()}-sponsor-photo`}
                                            className={`w-16 h-16 md:w-20 md:h-20 rounded-full object-cover border-2 ${
                                                s.highlight
                                                    ? "border-[#ff5e00]"
                                                    : "border-[#00f3ff]"
                                            }`}
                                        />
                                        <span
                                            className={`absolute -bottom-1 -right-1 w-7 h-7 grid place-items-center rounded-full bg-[#050505] border ${
                                                s.highlight
                                                    ? "border-[#ff5e00] text-[#ff5e00]"
                                                    : "border-[#00f3ff] text-[#00f3ff]"
                                            }`}
                                        >
                                            <Quote size={12} />
                                        </span>
                                    </div>
                                    <div>
                                        <div className="font-display font-bold text-lg md:text-xl leading-tight">
                                            {SPONSOR.name}
                                        </div>
                                        <div className="font-mono text-[10px] uppercase tracking-[0.25em] text-[#a3a3a3] mt-2 leading-relaxed">
                                            {SPONSOR.role}
                                        </div>
                                    </div>
                                </div>
                                <div
                                    className={`inline-block mt-2 px-3 py-1.5 font-mono text-[10px] tracking-[0.3em] border ${
                                        s.highlight
                                            ? "text-[#ff5e00] border-[#ff5e00]/40"
                                            : "text-[#00f3ff] border-[#00f3ff]/40"
                                    }`}
                                >
                                    VERDICT · {s.sponsor.verdict.toUpperCase()}
                                </div>
                            </div>

                            {/* Sponsor quote */}
                            <div className="lg:col-span-8 lg:border-l lg:border-white/10 lg:pl-10">
                                <p className="text-base md:text-lg text-white leading-relaxed italic font-light">
                                    “{s.sponsor.quote}”
                                </p>

                                {s.sponsor.points && (
                                    <ul className="mt-6 space-y-3">
                                        {s.sponsor.points.map((p, i) => (
                                            <li
                                                key={i}
                                                className="flex items-start gap-4 text-sm md:text-base"
                                            >
                                                <span className="font-mono text-[10px] tracking-[0.3em] text-[#ff5e00] mt-1.5 shrink-0 min-w-[72px]">
                                                    0{i + 1} ·{" "}
                                                    {p.label.toUpperCase()}
                                                </span>
                                                <span className="text-[#a3a3a3] leading-relaxed">
                                                    {p.text}
                                                </span>
                                            </li>
                                        ))}
                                    </ul>
                                )}

                                {s.sponsor.critical && (
                                    <div
                                        className={`mt-6 border-l-2 pl-5 py-1 ${
                                            s.highlight
                                                ? "border-[#ff5e00]"
                                                : "border-[#00f3ff]"
                                        }`}
                                    >
                                        <div className="font-mono text-[10px] tracking-[0.3em] text-[#737373] mb-2">
                                            {s.highlight
                                                ? "// FINAL WORD"
                                                : "// CRITICAL REMARK"}
                                        </div>
                                        <p className="text-sm md:text-base text-[#d1d1d1] leading-relaxed">
                                            {s.sponsor.critical}
                                        </p>
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>
                </div>
            )}
        </div>
    );
};

const Timeline = () => {
    return (
        <section
            id="timeline"
            data-testid="timeline-section"
            className="relative py-24 lg:py-32 bg-[#050505]"
        >
            <div className="max-w-7xl mx-auto px-6 lg:px-10">
                <div className="text-center max-w-3xl mx-auto mb-20">
                    <p
                        className="font-mono text-xs uppercase tracking-[0.3em] text-[#00f3ff] mb-4"
                        data-aos="fade-up"
                    >
                        // 3 Iterations · 3 Lessons
                    </p>
                    <h2
                        className="font-display font-black uppercase tracking-tight text-4xl md:text-5xl lg:text-6xl leading-[0.95]"
                        data-aos="fade-up"
                        data-aos-delay="100"
                    >
                        From <span className="text-[#737373]">Cardboard</span>{" "}
                        to <span className="text-[#ff5e00]">Plywood</span>.
                    </h2>
                    <p
                        className="mt-6 text-base md:text-lg text-[#a3a3a3] leading-relaxed"
                        data-aos="fade-up"
                        data-aos-delay="200"
                    >
                        Engineering is iteration. Each version of RoboHand
                        solved a specific failure mode of the version before
                        it.
                    </p>
                </div>

                <div className="relative">
                    {/* Vertical line */}
                    <div className="hidden lg:block absolute left-1/2 -translate-x-1/2 top-0 bottom-0 w-px bg-gradient-to-b from-transparent via-[#00f3ff]/40 to-transparent" />

                    <div className="space-y-24 lg:space-y-32">
                        {stages.map((s, i) => (
                            <TimelineStage key={i} s={s} index={i} />
                        ))}
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Timeline;
