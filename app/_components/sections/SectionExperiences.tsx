import { Language } from '@/app/_constants/language'
import { SECTION_EXPERIENCES } from '@/app/_contents/SectionExperiences'
import { parseText } from '@/app/_utils/parseText'
import React from 'react'
import SectionHeading from '../SectionHeading'

type Props = {
  language: Language
  sectionRef: React.RefObject<HTMLElement>
}

function SectionExperiences({ language, sectionRef }: Props) {
  return (
    <section ref={sectionRef} id='Experiences' className='scroll-mt-24 py-10 sm:py-12'>
      <div className='space-y-8'>
        <SectionHeading>Experiences</SectionHeading>

        {[
          {
            subSection: 'Experience',
            data: SECTION_EXPERIENCES.experience[language],
          },
          {
            subSection: 'Honors & Awards',
            data: SECTION_EXPERIENCES.awards[language],
          },
          {
            subSection: 'Projects',
            data: SECTION_EXPERIENCES.projects[language],
          },
        ].map(({ subSection, data }, subSectionIndex) => (
          <div key={subSectionIndex} className='space-y-2'>
            <h3 className='text-lg font-medium'>{subSection}</h3>
            <ul className='divide-y divide-line'>
              {data.map(({ title, period, content }, index) => (
                <li key={index} className='space-y-1 py-3'>
                  <div className='flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between'>
                    <p className='text-[15px] font-medium'>{title}</p>
                    {period.length > 0 && (
                      <p className='text-sm text-fg-subtle tabular-nums sm:shrink-0 sm:pl-4'>
                        {period}
                      </p>
                    )}
                  </div>
                  {content.length > 0 && (
                    <p className='text-sm leading-6 text-fg-muted'>{parseText(content)}</p>
                  )}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  )
}

export default React.memo(SectionExperiences)
