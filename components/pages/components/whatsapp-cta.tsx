"use client";

export default function WhatsappCta() {
    return (
        <section className="container mx-auto mt-16">
            <div className="rounded-full bg-[#1DB954] px-8 py-5 md:py-6 flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
                <p className="text-white text-lg md:text-xl font-semibold">Contact us on Whatsapp</p>
                <button
                    type="button"
                    className="h-12 px-10 rounded-full bg-white text-black font-semibold hover:bg-white/90 transition w-full md:w-auto"
                >
                    Start Chat
                </button>
            </div>
        </section>
    );
}
