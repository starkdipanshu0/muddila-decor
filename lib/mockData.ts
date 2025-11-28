export interface Product {
    id: string;
    title: string;
    price: number;
    category: "Tabletop" | "Floor" | "Hanging";
    image: string;
    dimensions?: string;
}

export const products: Product[] = [
    {
        id: "1",
        title: "The Minimalist Cylinder",
        price: 45,
        category: "Tabletop",
        image: "https://images.unsplash.com/photo-1581539250439-c96689b516dd?auto=format&fit=crop&w=800&q=80",
        dimensions: "6x6 inches",
    },
    {
        id: "2",
        title: "Textured Clay Vase",
        price: 65,
        category: "Tabletop",
        image: "https://images.unsplash.com/photo-1610701596007-11502861dcfa?auto=format&fit=crop&w=800&q=80",
        dimensions: "8x10 inches",
    },
    {
        id: "3",
        title: "Large Floor Planter",
        price: 120,
        category: "Floor",
        image: "https://images.unsplash.com/photo-1485955900006-10f4d324d411?auto=format&fit=crop&w=800&q=80",
        dimensions: "12x18 inches",
    },
    {
        id: "4",
        title: "Hanging Macrame Pot",
        price: 35,
        category: "Hanging",
        image: "https://images.unsplash.com/photo-1592150621744-aca64f48394a?auto=format&fit=crop&w=800&q=80",
        dimensions: "5x5 inches",
    },
    {
        id: "5",
        title: "Matte White Bowl",
        price: 55,
        category: "Tabletop",
        image: "https://images.unsplash.com/photo-1578500494198-246f612d3b3d?auto=format&fit=crop&w=800&q=80",
        dimensions: "10x4 inches",
    },
    {
        id: "6",
        title: "Tall Terracotta",
        price: 95,
        category: "Floor",
        image: "https://images.unsplash.com/photo-1517849845537-4d257902454a?auto=format&fit=crop&w=800&q=80",
        dimensions: "10x20 inches",
    },
];
