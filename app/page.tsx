import CTA from "@/components/landing/cta-section"
import FeaturedProducts from "@/components/landing/featured-products"
import HeroSection from "@/components/landing/hero-section"
import NewsletterSection from "@/components/landing/newsletter-section"
import Testimonials from "@/components/landing/testimonials"

export default function Home() {
  return (
    <div className="w-full">
      <HeroSection />
      <FeaturedProducts />
      <Testimonials />
      <CTA />
      <NewsletterSection />
    </div>
  )
}
