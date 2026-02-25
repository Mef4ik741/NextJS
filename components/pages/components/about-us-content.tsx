"use client";

import Image from "next/image";
import { ArrowRight } from "lucide-react";

export default function AboutUsContent() {
    return (
        <div className="space-y-16">
            <section className="container mx-auto mt-6 text-center">
                <h2 className="text-white text-2xl font-semibold">Saudi, a kingdom that inspires</h2>
                <p className="text-white/70 text-sm max-w-[560px] mx-auto mt-2">
                    A land of history, hospitality, and breathtaking landscapes—where tradition and modern life meet.
                </p>
            </section>

            <section className="container mx-auto">
                <h3 className="text-white text-[28px] font-semibold">Traditions of Saudi Arabia</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10 items-start">
                    <div className="relative overflow-hidden rounded-[32px] h-[420px]">
                        <Image src="/tabuk.jpg" alt="Traditions" fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/10" />
                    </div>

                    <div className="flex flex-col gap-8">
                        <div className="rounded-[32px] bg-black border border-white/10 p-8 relative min-h-[260px]">
                            <h4 className="text-white text-xl font-semibold">Language</h4>
                            <p className="text-white/70 text-sm leading-relaxed mt-4">
                                Arabic is the official language of Saudi Arabia, and the primary language used in all daily and public interactions.
                                English serves as an important second language in the Kingdom, especially in major cities and business settings.
                            </p>

                            <button
                                type="button"
                                aria-label="Explore language"
                                className="absolute right-6 bottom-6 h-10 w-10 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition"
                            >
                                <ArrowRight className="h-4 w-4" />
                            </button>
                        </div>

                        <div className="relative overflow-hidden rounded-[32px] h-[260px]">
                            <Image src="/qarah.jpg" alt="Traditions image" fill className="object-cover" />
                            <div className="absolute inset-0 bg-black/10" />
                        </div>
                    </div>
                </div>
            </section>

            <section className="container mx-auto">
                <h3 className="text-white text-[28px] font-semibold">Culture</h3>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mt-10 items-start">
                    <div className="rounded-[32px] bg-black border border-white/10 p-8 relative min-h-[320px]">
                        <p className="text-white/70 text-sm leading-relaxed">
                            Saudi Arabia is rich in heritage and traditions that have been shaped by the country’s history.
                            Hospitality, respect, and strong family values are at the heart of daily life.
                            From traditional music and dance to art and cuisine, culture is deeply connected to the land and its people.
                        </p>

                        <button
                            type="button"
                            aria-label="Explore culture"
                            className="absolute right-6 bottom-6 h-10 w-10 rounded-full bg-white/10 border border-white/25 backdrop-blur-sm flex items-center justify-center text-white hover:bg-white/20 transition"
                        >
                            <ArrowRight className="h-4 w-4" />
                        </button>
                    </div>

                    <div className="relative overflow-hidden rounded-[32px] h-[320px]">
                        <Image src="/hisma.jpg" alt="Culture" fill className="object-cover" />
                        <div className="absolute inset-0 bg-black/10" />
                    </div>
                </div>
            </section>

            <section className="container mx-auto">
                <h3 className="text-white text-[28px] font-semibold">Currency &amp; Payments</h3>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mt-10">
                    <div className="rounded-[28px] bg-black border border-white/10 p-8">
                        <h4 className="text-white text-lg font-semibold">Currency Exchange</h4>
                        <p className="text-white/70 text-sm leading-relaxed mt-4">
                            You can convert or receive money in Saudi Arabia by transferring funds online or through a bank.
                            Most major cities offer exchange services, and official exchange counters can be found at airports.
                        </p>
                    </div>

                    <div className="rounded-[28px] bg-black border border-white/10 p-8">
                        <h4 className="text-white text-lg font-semibold">Send and receive money</h4>
                        <p className="text-white/70 text-sm leading-relaxed mt-4">
                            At banks in the Kingdom, you can exchange currency or send/receive money.
                            Electronic payments are widely accepted in shops, restaurants, and tourist locations.
                        </p>
                    </div>
                </div>
            </section>
        </div>
    );
}
