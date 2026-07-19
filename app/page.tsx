'use client'

import { useEffect, useMemo, useRef } from 'react'
import { useAtom, useSetAtom } from 'jotai'
import { useSearchParams } from 'next/navigation'
import SectionTop from './_components/sections/SectionTop'
import { activeSectionAtom, languageAtom } from './_stores/atoms'
import SectionAbout from './_components/sections/SectionAbout'
import SectionExperiences from './_components/sections/SectionExperiences'
import SectionResearch from './_components/sections/SectionResearch'
import SectionHobby from './_components/sections/SectionHobby'
import ScrollToTopButton from './_components/ScrollToTopButton'
import Reveal from './_components/Reveal'
import { LANGUAGES, Language } from './_constants/language'
import { PARAMS } from './_constants/params'
import { useScrollSpy } from './_hooks/useScrollSpy'

export default function Home() {
  const setActiveSection = useSetAtom(activeSectionAtom)
  const [language, setLanguage] = useAtom(languageAtom)
  const searchParams = useSearchParams()

  useEffect(() => {
    if (searchParams.has(PARAMS.LANG)) {
      const lang = searchParams.get(PARAMS.LANG)
      if (Object.values(LANGUAGES).includes(lang as Language)) {
        setLanguage(lang as Language)
      }
    }
  }, [searchParams, setLanguage])

  const aboutRef = useRef<HTMLElement>(null)
  const experiencesRef = useRef<HTMLElement>(null)
  const researchRef = useRef<HTMLElement>(null)
  const hobbyRef = useRef<HTMLElement>(null)
  const sectionRefs = useMemo(
    () => [aboutRef, experiencesRef, researchRef, hobbyRef],
    [],
  )
  const activeSection = useScrollSpy(sectionRefs)

  useEffect(() => {
    if (activeSection === undefined) return
    setActiveSection(activeSection)
  }, [activeSection, setActiveSection])

  return (
    <>
      <div className='mx-auto max-w-2xl px-6'>
        <SectionTop />
        <Reveal>
          <SectionAbout sectionRef={aboutRef} language={language} />
        </Reveal>
        <Reveal>
          <SectionExperiences sectionRef={experiencesRef} language={language} />
        </Reveal>
        <Reveal>
          <SectionResearch sectionRef={researchRef} language={language} />
        </Reveal>
        <Reveal>
          <SectionHobby sectionRef={hobbyRef} language={language} />
        </Reveal>
      </div>
      <ScrollToTopButton />
    </>
  )
}
