"use client";

import Image from "next/image";

interface FeaturedDestinationProps {
    title: string;
    subtitle: string;
    description: string;
    image: string;
}

export default function FeaturedDestination({ title, subtitle, description, image }: FeaturedDestinationProps) {
    return (
        <section className="mt-24 w-full">
            <div className="relative w-full overflow-hidden rounded-[80px] min-h-[640px]">
                <Image src={image} alt={title} fill className="object-cover" priority={false} />
                <div className="absolute inset-0 bg-black/35" />

                <div className="relative z-10 flex h-full flex-col justify-end px-10 py-12 lg:px-16 lg:py-16">
                    <p className="text-white/90 text-2xl font-medium tracking-wide">{subtitle}</p>
                    <h2 className="text-white text-[72px] leading-[72px] font-extrabold max-w-[520px]">{title}</h2>
                    <p className="text-white/90 text-lg max-w-[760px] mt-6">{description}</p>
                </div>
            </div>
        </section>
    );
}
