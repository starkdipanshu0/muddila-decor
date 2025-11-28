"use client";

import { motion } from "framer-motion";

export default function Marquee() {
    const text = "HANDCRAFTED • SUSTAINABLE • MODERN • MUDDILA • ";
    const repeatCount = 10; // Enough to fill screen

    return (
        <div className="w-full overflow-hidden bg-secondary py-4 border-y border-border">
            <motion.div
                className="flex whitespace-nowrap"
                animate={{ x: [0, -1000] }} // Adjust based on width
                transition={{
                    x: {
                        repeat: Infinity,
                        repeatType: "loop",
                        duration: 20,
                        ease: "linear",
                    },
                }}
            >
                {Array.from({ length: repeatCount }).map((_, i) => (
                    <span
                        key={i}
                        className="text-sm md:text-base font-medium tracking-[0.2em] text-muted-foreground mr-8"
                    >
                        {text}
                    </span>
                ))}
            </motion.div>
        </div>
    );
}
