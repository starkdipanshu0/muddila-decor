"use client";

import Link from "next/link";
import { Button } from "@/components/ui/button";
import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export default function Hero() {
    return (
        <section className="relative min-h-screen w-full overflow-hidden bg-[#F4E4D8] flex items-center pt-20">
            <div className="container mx-auto px-4 md:px-6 h-full">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 h-full items-center">

                    {/* Left: Typography */}
                    <div className="flex flex-col justify-center items-center z-10 text-center">
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ duration: 0.8, ease: "easeOut" }}
                        >
                            <span className="text-primary font-medium tracking-[0.2em] mb-4 block text-sm md:text-base uppercase">
                                Modern Organic Living
                            </span>
                            <h1 className="font-serif text-5xl md:text-7xl lg:text-8xl leading-[1.1] text-[#2C2420] mb-6">
                                The Art of <br />
                                <span className="italic text-primary">Stillness.</span>
                            </h1>
                            <p className="text-[#6B5D54] text-lg md:text-xl max-w-md mx-auto mb-8 leading-relaxed font-light">
                                Handcrafted ceramics designed to bring a breath of fresh air and timeless elegance into your sanctuary.
                            </p>

                            <div className="flex gap-4 justify-center">
                                <Button
                                    asChild
                                    size="lg"
                                    className="bg-[#2C2420] text-[#F4E4D8] hover:bg-primary hover:text-white rounded-full px-8 py-6 text-lg transition-all duration-300 shadow-lg hover:shadow-xl"
                                >
                                    <Link href="/shop" className="flex items-center gap-2">
                                        Shop Collection <ArrowRight className="h-4 w-4" />
                                    </Link>
                                </Button>
                                <Button
                                    asChild
                                    variant="outline"
                                    size="lg"
                                    className="border-[#2C2420] text-[#2C2420] hover:bg-[#E8D4C5] rounded-full px-8 py-6 text-lg transition-all duration-300"
                                >
                                    <Link href="/about">Our Story</Link>
                                </Button>
                            </div>
                        </motion.div>
                    </div>

                    {/* Right: Video/Visual */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        transition={{ duration: 1, delay: 0.2, ease: "easeOut" }}
                        className="relative h-[60vh] lg:h-[80vh] w-full rounded-[2rem] overflow-hidden shadow-2xl"
                    >
                        <video
                            autoPlay
                            loop
                            muted
                            playsInline
                            className="h-full w-full object-cover"
                        >
                            {/* A fresh, bright video of plants/sunlight/ceramics */}
                            <source
                                src="https://videos.pexels.com/video-files/4069480/4069480-uhd_2560_1440_25fps.mp4"
                                type="video/mp4"
                            />
                            Your browser does not support the video tag.
                        </video>
                        {/* Subtle gradient overlay for depth */}
                        <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
                    </motion.div>

                </div>
            </div>

            {/* Decorative Background Element */}
            <div className="absolute top-0 right-0 w-1/3 h-full bg-[#E8D4C5]/30 -z-0 blur-3xl rounded-l-full" />
        </section>
    );
}
