import Hero from "@/components/ui/hero";
import { Metadata } from "next";
import Destenations from "@/components/pages/components/destenations";
import TravelEssentials from "@/components/pages/components/travel-essentials";
import WhatsappCta from "@/components/pages/components/whatsapp-cta";
import NeomBanner from "@/components/pages/components/neom-banner";
import Footer from "@/components/layout/footer";

export const metadata: Metadata = {
    title: "Destenations",
    description: "Discover the country's hidden gems and breathtaking landscapes",
};

export default function DestenationsPage() {

    return (
        <div className="bg-black space-y-10">
            <Hero
                image="/destenations.png"
                title="Destenations"
                description="Saudi Arabia is rich in heritage and history. The country is 
                    home to hundreds of historically important sites." />

            <Destenations />
            <TravelEssentials />
            <WhatsappCta />
            <NeomBanner />
            <Footer />
        </div>
    )
}