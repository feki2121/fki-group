import { Footer } from '@/components/layout/footer'
import { Header } from '@/components/layout/header'
import { IntroSection } from '@/components/sections/intro-section'

export default function Page() {
  return (
    <>
      <Header />
      <main>
        <IntroSection />
      </main>
      <Footer />
    </>
  )
}
