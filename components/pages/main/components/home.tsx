import Hero from "@/components/ui/hero";
import { CarouselSlider } from "./carousel";
import Destenations from "../../components/destenations";
import FeaturedDestination from "../../components/featured-destination";
import ExploreBanner from "../../components/explore-banner";
import Footer from "@/components/layout/footer";

export default function HomePage() {
    return (
        <div className="space-y-10 bg-black">
            <Hero image="/explore.jpg" title="Explore Saudi Arabia" description="Saudi Arabia is rich in heritage and history. The country is home to hundreds of historically important sites." />
            <CarouselSlider />
            <Destenations />
            <FeaturedDestination
                subtitle="Hisma"
                title="Desert"
                description="The breathtaking landscape of Saudi Arabia is full of wonders—vast deserts, towering mountains, and hidden valleys. Explore unforgettable routes and discover places where nature feels untouched."
                image="/hisma.jpg"
            />
            <ExploreBanner title="Explore Saudi Arabia" image="/qarah.jpg" />
            <Footer />
        </div>
    )
}