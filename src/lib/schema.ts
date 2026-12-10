import { siteConfig } from './seo'

const PRACTICE_ID = `${siteConfig.url}/#practice`
const WEBSITE_ID = `${siteConfig.url}/#website`
export const ALEX_ID = `${siteConfig.url}/about#dr-alex-eckert`
export const FRED_ID = `${siteConfig.url}/about#dr-fred-sanfilipo`

// Must match the hours shown on /contact and /faq (and Google Business Profile).
const officeHours = [
  { day: 'Monday', opens: '12:00', closes: '17:00' },
  { day: 'Tuesday', opens: '08:00', closes: '18:00' },
  { day: 'Wednesday', opens: '08:00', closes: '18:00' },
  { day: 'Thursday', opens: '08:00', closes: '17:00' },
  { day: 'Friday', opens: '08:00', closes: '17:00' },
]

// Mirrors the treatments on /services (ids are the #anchors there).
const practiceServices = [
  { id: 'cmt', name: 'Chiropractic Manipulative Therapy (adjustments)' },
  { id: 'flexion-distraction', name: 'Flexion-Distraction & Spinal Decompression' },
  { id: 'iastm', name: 'Instrument-Assisted Soft-Tissue Mobilization (IASTM)' },
  { id: 'shockwave', name: 'Shockwave Therapy' },
  { id: 'bfrt', name: 'Blood Flow Restriction Therapy (BFRT)' },
  { id: 'cupping', name: 'Cupping Therapy' },
  { id: 'nerve-flossing', name: 'Nerve Flossing' },
  { id: 'nutrition', name: 'Nutrition Counseling' },
  { id: 'exercise', name: 'Exercise Programming & Rehabilitation' },
]

const personRef = (id: string, name: string) => ({ '@type': 'Person', '@id': id, name })
const alexRef = () => personRef(ALEX_ID, 'Alex Eckert')
const fredRef = () => personRef(FRED_ID, 'Fred SanFilipo')

export function localBusinessSchema() {
  return {
    '@context': 'https://schema.org',
    // Chiropractor is the most specific type. MedicalClinic is added because
    // schema.org only allows medicalSpecialty / availableService on medical
    // organizations and clinics, not on Chiropractor by itself.
    '@type': ['Chiropractor', 'MedicalClinic'],
    '@id': PRACTICE_ID,
    name: siteConfig.name,
    // Old practice name is still searched ("performance health" in Search
    // Console) — alternateName tells Google it's the same business.
    alternateName: ['Oak & Olive', 'Performance Health Clinic of Rochester'],
    legalName: 'Performance Health Chiropractic of Rochester, P.C.',
    description: siteConfig.description,
    url: siteConfig.url,
    logo: `${siteConfig.url}/logo.png`,
    image: `${siteConfig.url}/logo.png`,
    telephone: '+1-585-429-5100',
    email: siteConfig.email,
    foundingDate: '2021',
    address: {
      '@type': 'PostalAddress',
      streetAddress: '2316 Lyell Ave, Suite 2',
      addressLocality: siteConfig.city,
      addressRegion: siteConfig.state,
      postalCode: siteConfig.zip,
      addressCountry: 'US',
    },
    hasMap: 'https://www.google.com/maps/search/?api=1&query=2316+Lyell+Ave+Suite+2+Rochester+NY+14606',
    openingHoursSpecification: officeHours.map((h) => ({
      '@type': 'OpeningHoursSpecification',
      dayOfWeek: `https://schema.org/${h.day}`,
      opens: h.opens,
      closes: h.closes,
    })),
    areaServed: [
      { '@type': 'City', name: 'Rochester', sameAs: 'https://en.wikipedia.org/wiki/Rochester,_New_York' },
      { '@type': 'City', name: 'Greece' },
      { '@type': 'City', name: 'Gates' },
      { '@type': 'City', name: 'Chili' },
    ],
    // "Chiropractic" is not a schema.org MedicalSpecialty value; these are.
    medicalSpecialty: ['https://schema.org/Musculoskeletal', 'https://schema.org/Physiotherapy'],
    availableService: practiceServices.map((s) => ({
      '@type': 'MedicalTherapy',
      name: s.name,
      url: `${siteConfig.url}/services#${s.id}`,
    })),
    founder: alexRef(),
    employee: [alexRef(), fredRef()],
    // TODO: `sameAs` links to the practice's real Google Business Profile /
    // Facebook / Instagram URLs, and `geo` coordinates.
  }
}

export function websiteSchema() {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': WEBSITE_ID,
    name: siteConfig.name,
    alternateName: siteConfig.shortName,
    url: siteConfig.url,
    publisher: { '@id': PRACTICE_ID },
    inLanguage: 'en-US',
  }
}

export function teamSchema() {
  const worksFor = { '@type': 'Chiropractor', '@id': PRACTICE_ID, name: siteConfig.name }
  return {
    '@context': 'https://schema.org',
    '@graph': [
      {
        '@type': 'Person',
        '@id': ALEX_ID,
        name: 'Alex Eckert',
        givenName: 'Alex',
        familyName: 'Eckert',
        honorificPrefix: 'Dr.',
        honorificSuffix: 'D.C.',
        jobTitle: 'Founder & Chiropractor',
        url: `${siteConfig.url}/about#dr-alex-eckert`,
        image: `${siteConfig.url}/doctor.jpg`,
        worksFor,
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'University at Buffalo' },
          { '@type': 'CollegeOrUniversity', name: 'University of Bridgeport' },
        ],
        hasCredential: [
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Bachelor of Science in Exercise Science' },
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Doctor of Chiropractic' },
        ],
      },
      {
        '@type': 'Person',
        '@id': FRED_ID,
        name: 'Fred SanFilipo',
        givenName: 'Fred',
        familyName: 'SanFilipo',
        honorificPrefix: 'Dr.',
        honorificSuffix: 'DC, DACBO',
        jobTitle: 'Chiropractic Orthopedist',
        url: `${siteConfig.url}/about#dr-fred-sanfilipo`,
        image: `${siteConfig.url}/Fred%20jpg.avif`,
        worksFor,
        alumniOf: [
          { '@type': 'CollegeOrUniversity', name: 'St. Bonaventure University' },
          { '@type': 'CollegeOrUniversity', name: 'New York Chiropractic College' },
          { '@type': 'CollegeOrUniversity', name: 'National College of Chiropractic' },
        ],
        hasCredential: [
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Bachelor of Science in Biology' },
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'degree', name: 'Doctor of Chiropractic' },
          { '@type': 'EducationalOccupationalCredential', credentialCategory: 'certification', name: 'Diplomate, American Chiropractic Board of Orthopedists (DACBO)' },
        ],
        memberOf: [
          { '@type': 'Organization', name: 'American Chiropractic Association' },
          { '@type': 'Organization', name: 'International Academy of Neuromusculoskeletal Medicine' },
        ],
      },
    ],
  }
}

export function conditionPageSchema({
  url,
  title,
  description,
  conditionName,
  symptoms,
  treatments,
}: {
  url: string
  title: string
  description: string
  conditionName: string
  symptoms: string[]
  treatments: { name: string; url: string }[]
}) {
  return {
    '@context': 'https://schema.org',
    '@type': 'MedicalWebPage',
    '@id': `${url}#webpage`,
    url,
    name: title,
    description,
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    publisher: { '@id': PRACTICE_ID },
    medicalAudience: { '@type': 'MedicalAudience', audienceType: 'Patient' },
    about: {
      '@type': 'MedicalCondition',
      name: conditionName,
      signOrSymptom: symptoms.map((s) => ({ '@type': 'MedicalSignOrSymptom', name: s })),
      possibleTreatment: treatments.map((t) => ({ '@type': 'MedicalTherapy', name: t.name, url: t.url })),
    },
  }
}

export function breadcrumbSchema(items: { name: string; url: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}

export function faqSchema(items: { question: string; answer: string }[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((item) => ({
      '@type': 'Question',
      name: item.question,
      acceptedAnswer: {
        '@type': 'Answer',
        text: item.answer,
      },
    })),
  }
}

export function articleSchema({
  title,
  description,
  datePublished,
  dateModified,
  slug,
  image,
}: {
  title: string
  description: string
  datePublished: string
  dateModified: string
  slug: string
  /** Site-relative image path (e.g. "/Foo%20Bar.png"); falls back to the logo. */
  image?: string
}) {
  const url = `${siteConfig.url}/blog/${slug}`
  return {
    '@context': 'https://schema.org',
    '@type': 'BlogPosting',
    headline: title,
    description,
    datePublished,
    dateModified,
    url,
    mainEntityOfPage: { '@type': 'WebPage', '@id': url },
    image: `${siteConfig.url}${image ?? '/logo.png'}`,
    inLanguage: 'en-US',
    isPartOf: { '@id': WEBSITE_ID },
    // Every post's byline is "Dr. Alex"; give search engines the full name and
    // link it to the bio on /about.
    author: {
      ...alexRef(),
      url: `${siteConfig.url}/about#dr-alex-eckert`,
    },
    publisher: {
      '@type': 'Organization',
      '@id': PRACTICE_ID,
      name: siteConfig.name,
      url: siteConfig.url,
      logo: {
        '@type': 'ImageObject',
        url: `${siteConfig.url}/logo.png`,
        width: 1500,
        height: 1500,
      },
    },
  }
}
