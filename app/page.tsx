'use client'

import { Suspense, useEffect, useMemo, useRef } from 'react'
import { useAtomValue, useSetAtom } from 'jotai'
import { useSearchParams } from 'next/navigation'
import SectionTop from './_components/sections/SectionTop'
import { activeSectionAtom, languageAtom } from './_stores/atoms'
import SectionAbout from './_components/sections/SectionAbout'
import SectionResearch from './_components/sections/SectionResearch'
import SectionHobby from './_components/sections/SectionHobby'
import ScrollToTopButton from './_components/ScrollToTopButton'
import Reveal from './_components/Reveal'
import { LANGUAGES } from './_constants/language'
import { PARAMS } from './_constants/params'
import { useScrollSpy } from './_hooks/useScrollSpy'

function LanguageFromUrl() {
  const setLanguage = useSetAtom(languageAtom)
  const searchParams = useSearchParams()

  useEffect(() => {
    const lang = searchParams.get(PARAMS.LANG)
    const language = lang === LANGUAGES.JP ? LANGUAGES.JP : LANGUAGES.EN
    setLanguage(language)
    document.documentElement.lang = language === LANGUAGES.JP ? 'ja' : 'en'
  }, [searchParams, setLanguage])

  return null
}

export default function Home() {
  const setActiveSection = useSetAtom(activeSectionAtom)
  const language = useAtomValue(languageAtom)
  const aboutRef = useRef<HTMLElement>(null)
  const researchRef = useRef<HTMLElement>(null)
  const hobbyRef = useRef<HTMLElement>(null)
  const sectionRefs = useMemo(() => [aboutRef, researchRef, hobbyRef], [])
  const activeSection = useScrollSpy(sectionRefs)

  useEffect(() => {
    if (activeSection === undefined) return
    setActiveSection(activeSection)
  }, [activeSection, setActiveSection])

  return (
    <>
      <Suspense fallback={null}>
        <LanguageFromUrl />
      </Suspense>
      <div className='mx-auto max-w-2xl px-6'>
        <SectionTop />
        <Reveal>
          <SectionAbout sectionRef={aboutRef} language={language} />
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
