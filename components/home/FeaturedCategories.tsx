"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";

const categories = [
    {
        title: "Tabletop",
        image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=800&q=80",
        href: "/shop?category=Tabletop",
    },
    {
        title: "Floor",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
        href: "/shop?category=Floor",
    },
    {
        title: "Hanging",
        image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80",
        href: "/shop?category=Hanging",
    },
];

export default function FeaturedCategories() {
    return (
        <section className="py-20 md:py-32 container mx-auto px-4 md:px-6">
            <div className="flex flex-col items-center text-center mb-16">
                <h2 className="font-serif text-3xl md:text-4xl mb-4">Curated Categories</h2>
                <p className="text-muted-foreground max-w-lg">
                    Explore our collection of handcrafted ceramics, designed to elevate every corner of your home.
                </p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {categories.map((category, index) => (
                    <Link key={index} href={category.href} className="group block">
                        <div className="relative aspect-[3/4] overflow-hidden rounded-lg bg-secondary mb-4">
                            <motion.div
                                whileHover={{ scale: 1.05 }}
                                transition={{ duration: 0.5 }}
                                className="h-full w-full relative"
                            >
                                <Image
                                    src={category.image}
                                    alt={category.title}
                                    fill
                                    className="object-cover transition-opacity duration-300 group-hover:opacity-90"
                                />
                            </motion.div>
                            <div className="absolute inset-0 flex items-center justify-center bg-black/20 opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                                <span className="text-white font-serif text-2xl tracking-widest border-b border-white pb-1">
                                    EXPLORE
                                </span>
                            </div>
                        </div>
                        <h3 className="text-center font-serif text-xl group-hover:text-accent transition-colors">
                            {category.title}
                        </h3>
                    </Link>
                ))}
            </div>
        </section>
    );
}
