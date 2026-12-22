export type DishCategory =
  | 'all'
  | 'raw-bar'
  | 'robata'
  | 'izakaya'
  | 'donabe-mains'
  | 'pass'

export type DishAspect = 'portrait' | 'landscape' | 'wide' | 'square'

export interface DishItem {
  id: string
  courseNumber: string
  title: string
  japaneseLabel: string
  category: Exclude<DishCategory, 'all'>
  station: string
  kitchen?: string
  image: string
  width: number
  height: number
  aspect: DishAspect
  featured?: boolean
  spanClass?: string
  description: string
  technique: string
  keyElements: string[]
}

export interface ExperienceItem {
  id: string
  role: string
  discipline: string
  property: string
  restaurant?: string
  location: string
  period: string
  highlight?: boolean
  summary: string
  responsibilities: string[]
}

export interface TrainingItem {
  property: string
  role: string
  duration: string
  focus: string
}

export interface SkillGroup {
  id: string
  code: string
  title: string
  japaneseLabel: string
  summary: string
  items: string[]
}

export interface EducationItem {
  qualification: string
  institution: string
  location: string
  year: string
}

export interface ChefProfile {
  name: string
  shortName: string
  role: string
  tagline: string
  headline: string
  subhead: string
  location: string
  availability: string
  email: string
  phones: string[]
  cvPath: string
  yearsExperience: string
  summary: string
  languages: { language: string; level: string }[]
  heroImage: string
}
