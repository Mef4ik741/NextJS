"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface TravelEssentialItem {
    id: number;
    title: string;
    image: string;
}

const essentials: TravelEssentialItem[] = [
    {
        id: 1,
        title: "About Saudi",
        image: "/explore.jpg",
    },
    {
        id: 2,
        title: "Safety Travel Tips",
        image: "/about-us.jpg",
    },
];

export default function TravelEssentials() {
    return (
        <section className="container mx-auto mt-24">
            <h3 className="text-white text-[28px] font-semibold">Travel Essentials</h3>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                {essentials.map((item) => (
                    <div key={item.id} className="relative overflow-hidden rounded-[32px] h-[300px]">
                        <Image src={item.image} alt={item.title} fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/30" />

                        <div className="absolute left-6 right-6 bottom-6">
                            <button
                                type="button"
                                className="w-full h-12 rounded-full bg-white/10 border border-white/15 backdrop-blur-md flex items-center justify-between px-5 text-white hover:bg-white/15 transition"
                            >
                                <span className="text-sm font-medium">{item.title}</span>
                                <span className="h-9 w-9 rounded-full bg-white/10 border border-white/15 flex items-center justify-center">
                                    <ArrowRight className="h-4 w-4" />
                                </span>
                            </button>
                        </div>
                    </div>
                ))}
            </div>
        </section>
    );
}
