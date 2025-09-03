import Header from "../../components/Header/Header"
import Hero from "../../components/Hero"
import HeroStrip from "../../components/HeroStrip/HeroStrip"
import Exclusive from "../../components/Exclusive/Exclusive"
import ImageCarousel from "../../components/ImageCarousel/ImageCarousel"

function LandingPage() {
  return (
    <div>
      <Header />
        <Hero />
        <HeroStrip />
        <Exclusive />
        <ImageCarousel />
    </div>
  )
}

export default LandingPage;