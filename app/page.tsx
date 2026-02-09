import { DynamicHeroSlider } from "@/components/dynamic-hero-slider"
import { DynamicAboutSection } from "@/components/dynamic-about-section"
import { DynamicContactForm } from "@/components/dynamic-contact-form"
import { GallerySection } from "@/components/gallery-section"
import { DynamicServicesSection } from "@/components/dynamic-services-section"
import { DynamicFooter } from "@/components/dynamic-footer"
import { Navigation } from "@/components/navigation"
import { WhatsAppFloat } from "@/components/whatsapp-float"

// Domain: jaipurisafa.com
// Brand: Safawala Jaipur
// Location: Jaipur

export default function Home() {
  return (
    <main className="min-h-screen">
      <Navigation />
      <DynamicHeroSlider location="Jaipur" />
      <DynamicAboutSection location="Jaipur" />
      <DynamicContactForm location="Jaipur" domain="jaipurisafa.com" />
      <GallerySection />
      <DynamicServicesSection location="Jaipur" domain="jaipurisafa.com" />
      <DynamicFooter location="Jaipur" domain="jaipurisafa.com" />
      <WhatsAppFloat />
    </main>
  )
}
