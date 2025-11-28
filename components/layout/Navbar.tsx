"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Menu, Leaf } from "lucide-react";
import { cn } from "@/lib/utils";
import CartDrawer from "@/components/cart/CartDrawer";
import { Button } from "@/components/ui/button";

export default function Navbar() {
    const [isScrolled, setIsScrolled] = useState(false);

    useEffect(() => {
        const handleScroll = () => {
            setIsScrolled(window.scrollY > 50);
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    return (
        <header
            className={cn(
                "fixed top-0 left-0 right-0 z-50 transition-all duration-300 ease-in-out border-b border-transparent",
                isScrolled
                    ? "bg-background/80 backdrop-blur-md py-4 border-border text-foreground"
                    : "bg-transparent py-6 text-primary"
            )}
        >
            <div className="container mx-auto px-4 md:px-6 flex items-center justify-between">
                {/* Mobile Menu Trigger */}
                <Button variant="ghost" size="icon" className="md:hidden">
                    <Menu className="h-6 w-6" />
                </Button>

                {/* Logo */}
                <Link href="/" className="flex items-center gap-2 group">
                    <div className="relative flex items-center justify-center h-10 w-10 rounded-full border border-current group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                        <Leaf className="h-5 w-5" />
                    </div>
                    <span className="text-2xl font-serif tracking-widest font-bold">
                        MUDDILA
                    </span>
                </Link>

                {/* Desktop Nav */}
                <nav className="hidden md:flex items-center gap-8 text-sm font-medium tracking-wide">
                    <Link href="/shop" className="hover:opacity-70 transition-opacity">
                        SHOP
                    </Link>
                    <Link href="/about" className="hover:opacity-70 transition-opacity">
                        ABOUT
                    </Link>
                    <Link href="/journal" className="hover:opacity-70 transition-opacity">
                        JOURNAL
                    </Link>
                </nav>

                {/* Icons */}
                <div className="flex items-center gap-2">
                    <Button variant="ghost" size="icon">
                        <Search className="h-5 w-5" />
                    </Button>
                    <CartDrawer />
                </div>
            </div>
        </header>
    );
}
