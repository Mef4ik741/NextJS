"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface RulesBannerProps {
    title: string;
    subtitle: string;
    image: string;
}

export default function RulesBanner({ title, subtitle, image }: RulesBannerProps) {
    return (
        <section className="container mx-auto mt-12">
            <div className="relative overflow-hidden rounded-[32px] h-[240px]">
                <Image src={image} alt={title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/35" />

                <div className="absolute inset-x-8 bottom-8 flex items-end justify-between">
                    <div className="text-white">
                        <p className="text-sm font-semibold tracking-wide">{subtitle}</p>
                        <h3 className="text-3xl font-extrabold leading-tight">{title}</h3>
                    </div>

                    <button
                        type="button"
                        aria-label="Explore"
                        className="h-10 w-10 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition"
                    >
                        <ArrowRight className="h-4 w-4" />
                    </button>
                </div>
            </div>
        </section>
    );
}
