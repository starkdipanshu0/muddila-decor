"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { Product } from "@/lib/mockData";
import { useCartStore } from "@/store/cartStore";
import { Button } from "@/components/ui/button";

interface ProductCardProps {
    product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
    const addItem = useCartStore((state) => state.addItem);

    return (
        <div className="group relative flex flex-col gap-3">
            <div className="relative aspect-[4/5] w-full overflow-hidden rounded-lg bg-secondary">
                <motion.div
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.4, ease: "easeOut" }}
                    className="h-full w-full relative"
                >
                    <Image
                        src={product.image}
                        alt={product.title}
                        fill
                        className="object-cover"
                        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                    />
                </motion.div>

                {/* Quick Add Button Overlay */}
                <div className="absolute inset-x-0 bottom-4 flex justify-center opacity-0 transition-opacity duration-300 group-hover:opacity-100 px-4">
                    <Button
                        className="w-full bg-white/90 text-black hover:bg-white shadow-lg backdrop-blur-sm"
                        onClick={() => addItem(product)}
                    >
                        <Plus className="mr-2 h-4 w-4" /> Quick Add
                    </Button>
                </div>
            </div>

            <div className="flex justify-between items-start">
                <div>
                    <h3 className="font-serif text-lg leading-none mb-1">{product.title}</h3>
                    <p className="text-sm text-muted-foreground">{product.category}</p>
                </div>
                <span className="font-sans font-bold text-lg">${product.price}</span>
            </div>
        </div>
    );
}
