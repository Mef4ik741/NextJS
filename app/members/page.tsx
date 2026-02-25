"use client";

import Hero from "@/components/ui/hero";
import AboutUsContent from "@/components/pages/components/about-us-content";
import WhatsappCta from "@/components/pages/components/whatsapp-cta";
import RulesBanner from "@/components/pages/components/rules-banner";
import Footer from "@/components/layout/footer";

export default function Members() {
    return (
        <div className="bg-black space-y-10">
            <Hero
                image="/about-us.jpg"
                title="About Us"
                description="Explore Saudi Arabia with us—discover traditions, culture, and essential travel information."
            />
            <AboutUsContent />
            <WhatsappCta />
            <RulesBanner title="Rules of Behaviour" subtitle="KSA" image="/kafd.jpg" />
            <Footer />
        </div>
    )
}