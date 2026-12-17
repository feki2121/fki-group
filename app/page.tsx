import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { IntroSection } from '@/components/sections/intro-section'
import { SolutionsSection } from '@/components/sections/solutions-section'
import { ServicesSection } from '@/components/sections/services-section'
import { AboutSection } from '@/components/sections/about-section'
import { WhyChooseSection } from '@/components/sections/why-choose-section'
import { ContactSection } from '@/components/sections/contact-section'
import { FloatingWhatsApp } from '@/components/ui/floating-whatsapp'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <IntroSection />
        <SolutionsSection />
        <ServicesSection />
        <AboutSection />
        <WhyChooseSection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  )
}
