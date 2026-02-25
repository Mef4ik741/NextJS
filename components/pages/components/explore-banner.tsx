"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

interface ExploreBannerProps {
    title: string;
    image: string;
}

export default function ExploreBanner({ title, image }: ExploreBannerProps) {
    return (
        <section className="container mx-auto mt-24 mb-24">
            <div className="relative overflow-hidden rounded-[80px] min-h-[380px]">
                <Image src={image} alt={title} fill className="object-cover" />
                <div className="absolute inset-0 bg-black/40" />

                <div className="relative z-10 flex h-full items-end justify-between px-10 py-12 lg:px-16 lg:py-16">
                    <h3 className="text-white text-[56px] leading-[56px] font-extrabold max-w-[320px]">{title}</h3>
                    <button
                        type="button"
                        aria-label="Explore"
                        className="h-16 w-16 rounded-full border border-white/40 bg-white/10 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition"
                    >
                        <ArrowRight className="h-6 w-6" />
                    </button>
                </div>
            </div>
        </section>
    );
}
