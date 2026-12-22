import { MotionConfig } from 'framer-motion'
import { SmoothScroll } from './components/SmoothScroll'
import { Navbar } from './components/Navbar'
import { HeroScene } from './components/HeroScene'
import { BlenderShowcase } from './components/BlenderShowcase'
import { DishGallery } from './components/DishGallery'
import { CraftLedger } from './components/CraftLedger'
import { ExperienceTimeline } from './components/ExperienceTimeline'
import { ContactSection } from './components/ContactSection'
import {
  chefProfile,
  dishes,
  education,
  experiences,
  foundationalTraining,
  skillGroups,
} from './data/portfolio'

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <SmoothScroll>
        <div className="min-h-[100svh] bg-[#151412] text-[#efe9de]">
          <Navbar />
          <main>
            <HeroScene profile={chefProfile} />
            <BlenderShowcase />
            <DishGallery dishes={dishes} />
            <CraftLedger skillGroups={skillGroups} />
            <ExperienceTimeline
              experiences={experiences}
              training={foundationalTraining}
              education={education}
            />
            <ContactSection />
          </main>
        </div>
      </SmoothScroll>
    </MotionConfig>
  )
}
