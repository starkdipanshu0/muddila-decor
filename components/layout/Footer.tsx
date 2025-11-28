import Link from "next/link";
import { Facebook, Instagram, Twitter } from "lucide-react";

export default function Footer() {
    return (
        <footer className="bg-secondary pt-20 pb-10 border-t border-border">
            <div className="container mx-auto px-4 md:px-6">
                <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
                    {/* Brand Column */}
                    <div className="space-y-4">
                        <h3 className="font-serif text-2xl tracking-widest">MUDDILA</h3>
                        <p className="text-muted-foreground text-sm leading-relaxed max-w-xs">
                            Handcrafted ceramics for the modern home. Sustainable, minimal, and timeless.
                        </p>
                    </div>

                    {/* Shop Column */}
                    <div>
                        <h4 className="font-medium mb-6 tracking-wide">SHOP</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><Link href="/shop" className="hover:text-foreground transition-colors">All Products</Link></li>
                            <li><Link href="/shop?category=tabletop" className="hover:text-foreground transition-colors">Tabletop</Link></li>
                            <li><Link href="/shop?category=floor" className="hover:text-foreground transition-colors">Floor Planters</Link></li>
                            <li><Link href="/shop?category=hanging" className="hover:text-foreground transition-colors">Hanging Pots</Link></li>
                        </ul>
                    </div>

                    {/* About Column */}
                    <div>
                        <h4 className="font-medium mb-6 tracking-wide">ABOUT</h4>
                        <ul className="space-y-4 text-sm text-muted-foreground">
                            <li><Link href="/about" className="hover:text-foreground transition-colors">Our Story</Link></li>
                            <li><Link href="/artisans" className="hover:text-foreground transition-colors">The Artisans</Link></li>
                            <li><Link href="/sustainability" className="hover:text-foreground transition-colors">Sustainability</Link></li>
                            <li><Link href="/contact" className="hover:text-foreground transition-colors">Contact Us</Link></li>
                        </ul>
                    </div>

                    {/* Socials/Newsletter Column */}
                    <div>
                        <h4 className="font-medium mb-6 tracking-wide">CONNECT</h4>
                        <div className="flex gap-4 mb-8">
                            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Instagram className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Facebook className="h-5 w-5" />
                            </Link>
                            <Link href="#" className="text-muted-foreground hover:text-foreground transition-colors">
                                <Twitter className="h-5 w-5" />
                            </Link>
                        </div>
                        <p className="text-xs text-muted-foreground">
                            &copy; {new Date().getFullYear()} Muddila Decor. All rights reserved.
                        </p>
                    </div>
                </div>
            </div>
        </footer>
    );
}
