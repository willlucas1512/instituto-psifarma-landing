import HeroSection from '@/components/HeroSection'
import PillarsSection from '@/components/PillarsSection'
import AboutCourse from '@/components/AboutCourse'
import ModulesSection from '@/components/ModulesSection'
import BonusSection from '@/components/BonusSection'
import TeachersSection from '@/components/TeachersSection'
import BenefitsSection from '@/components/BenefitsSection'
import FAQSection from '@/components/FAQSection'
import Footer from '@/components/Footer'

export default function Home() {
  return (
    <main className="min-h-screen">
      <HeroSection />
      <PillarsSection />
      <AboutCourse />
      <ModulesSection />
      <BonusSection />
      <TeachersSection />
      <BenefitsSection />
      <FAQSection />
      <Footer />
    </main>
  )
}

