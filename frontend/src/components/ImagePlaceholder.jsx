import React from "react";

/**
 * ImagePlaceholder
 * ----------------
 * Renders a dark, gridded placeholder with corner brackets.
 *
 * 🔧 TO SWAP WITH YOUR REAL PHOTO:
 *   Replace the entire <ImagePlaceholder ... /> usage with:
 *     <img src="YOUR_IMAGE.jpg" alt="..." className="..." />
 *
 * The `label` prop is just a visible hint of what image goes here.
 */
const ImagePlaceholder = ({ label = "IMAGE", className = "", testid }) => {
    return (
        <div
            data-testid={testid}
            className={`image-placeholder ${className}`}
            role="img"
            aria-label={`Placeholder for ${label}`}
        >
            <div className="ph-grid" />
            <div className="relative z-10 flex flex-col items-center gap-2 px-4 text-center">
                <span className="text-[10px] tracking-[0.4em] text-[#ff5e00]">
                    [ INSERT IMAGE ]
                </span>
                <span className="text-xs text-[#a3a3a3]">{label}</span>
                <span className="text-[10px] text-[#737373]">
                    src=&quot;YOUR_IMAGE.jpg&quot;
                </span>
            </div>
        </div>
    );
};

export default ImagePlaceholder;
