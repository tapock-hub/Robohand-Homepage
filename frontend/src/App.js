import React, { useEffect } from "react";
import AOS from "aos";
import "aos/dist/aos.css";

import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Description from "@/components/Description";
import Technical from "@/components/Technical";
import Timeline from "@/components/Timeline";
import Authors from "@/components/Authors";
import Roadmap from "@/components/Roadmap";
import Footer from "@/components/Footer";

import "@/App.css";

/**
 * RoboHand — Beat The Machine
 * ----------------------------------------------------------------
 * Single-page Kickstarter-style landing page for the
 * "Arduino Rock-Paper-Scissors Master" engineering thesis project.
 *
 * Sections:
 *  1. Hero ("BEAT THE MACHINE")
 *  2. Detailed Project Description
 *  3. Functional & Technical Requirements
 *  4. Development Evolution (3-stage timeline)
 *  5. About the Authors (Nazar / Alisher)
 *  6. Future Roadmap
 *  7. Footer
 *
 * 🖼️  IMAGES: All photos are rendered as gray placeholders with
 *     corner brackets. Search the codebase for the comment
 *     "REPLACE WITH" to find every swap-in point — each one tells
 *     you exactly which photo goes there.
 * ----------------------------------------------------------------
 */
function App() {
    useEffect(() => {
        AOS.init({
            duration: 700,
            once: true,
            easing: "ease-out-cubic",
            offset: 80,
        });
    }, []);

    return (
        <div className="App bg-[#050505] text-white min-h-screen">
            <Navbar />
            <main>
                <Hero />
                <Description />
                <Technical />
                <Timeline />
                <Authors />
                <Roadmap />
            </main>
            <Footer />
        </div>
    );
}

export default App;
