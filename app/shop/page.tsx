"use client";

import { useState, useEffect, Suspense } from "react";
import { useSearchParams } from "next/navigation";
import { products, Product } from "@/lib/mockData";
import ProductCard from "@/components/product/ProductCard";
import { Checkbox } from "@/components/ui/checkbox";
import { Slider } from "@/components/ui/slider";
import {
    Accordion,
    AccordionContent,
    AccordionItem,
    AccordionTrigger,
} from "@/components/ui/accordion";
import { Separator } from "@/components/ui/separator";

function ShopContent() {
    const searchParams = useSearchParams();
    const categoryParam = searchParams.get("category");

    const [filteredProducts, setFilteredProducts] = useState<Product[]>(products);
    const [selectedCategories, setSelectedCategories] = useState<string[]>([]);
    const [priceRange, setPriceRange] = useState([0, 200]);

    useEffect(() => {
        if (categoryParam) {
            setSelectedCategories([categoryParam]);
        }
    }, [categoryParam]);

    useEffect(() => {
        let result = products;

        // Filter by Category
        if (selectedCategories.length > 0) {
            result = result.filter((p) => selectedCategories.includes(p.category));
        }

        // Filter by Price
        result = result.filter((p) => p.price >= priceRange[0] && p.price <= priceRange[1]);

        setFilteredProducts(result);
    }, [selectedCategories, priceRange]);

    const toggleCategory = (category: string) => {
        setSelectedCategories((prev) =>
            prev.includes(category)
                ? prev.filter((c) => c !== category)
                : [...prev, category]
        );
    };

    return (
        <div className="container mx-auto px-4 md:px-6 py-24 md:py-32">
            <div className="flex flex-col md:flex-row gap-12">
                {/* Sidebar Filters */}
                <aside className="w-full md:w-64 flex-shrink-0">
                    <div className="sticky top-24 space-y-8">
                        <div>
                            <h1 className="font-serif text-4xl mb-6">Shop</h1>
                            <p className="text-muted-foreground text-sm">
                                {filteredProducts.length} Products
                            </p>
                        </div>
                        <Separator />

                        <Accordion type="multiple" defaultValue={["category", "price"]} className="w-full">
                            <AccordionItem value="category">
                                <AccordionTrigger className="text-base font-medium">Category</AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-3 pt-2">
                                        {["Tabletop", "Floor", "Hanging"].map((cat) => (
                                            <div key={cat} className="flex items-center space-x-2">
                                                <Checkbox
                                                    id={`cat-${cat}`}
                                                    checked={selectedCategories.includes(cat)}
                                                    onCheckedChange={() => toggleCategory(cat)}
                                                />
                                                <label
                                                    htmlFor={`cat-${cat}`}
                                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70 cursor-pointer"
                                                >
                                                    {cat}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="price">
                                <AccordionTrigger className="text-base font-medium">Price</AccordionTrigger>
                                <AccordionContent>
                                    <div className="pt-4 px-1">
                                        <Slider
                                            defaultValue={[0, 200]}
                                            max={200}
                                            step={5}
                                            value={priceRange}
                                            onValueChange={setPriceRange}
                                            className="mb-4"
                                        />
                                        <div className="flex justify-between text-sm text-muted-foreground">
                                            <span>${priceRange[0]}</span>
                                            <span>${priceRange[1]}</span>
                                        </div>
                                    </div>
                                </AccordionContent>
                            </AccordionItem>

                            <AccordionItem value="size">
                                <AccordionTrigger className="text-base font-medium">Size</AccordionTrigger>
                                <AccordionContent>
                                    <div className="space-y-3 pt-2">
                                        {["Small", "Medium", "Large"].map((size) => (
                                            <div key={size} className="flex items-center space-x-2">
                                                <Checkbox id={`size-${size}`} />
                                                <label
                                                    htmlFor={`size-${size}`}
                                                    className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
                                                >
                                                    {size}
                                                </label>
                                            </div>
                                        ))}
                                    </div>
                                </AccordionContent>
                            </AccordionItem>
                        </Accordion>
                    </div>
                </aside>

                {/* Product Grid - Masonry Layout */}
                <div className="flex-1">
                    {filteredProducts.length === 0 ? (
                        <div className="h-64 flex items-center justify-center text-muted-foreground">
                            No products found.
                        </div>
                    ) : (
                        <div className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
                            {filteredProducts.map((product) => (
                                <div key={product.id} className="break-inside-avoid">
                                    <ProductCard product={product} />
                                </div>
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}

export default function ShopPage() {
    return (
        <Suspense fallback={<div className="min-h-screen flex items-center justify-center">Loading...</div>}>
            <ShopContent />
        </Suspense>
    );
}
