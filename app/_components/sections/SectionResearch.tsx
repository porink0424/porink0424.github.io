import { Language } from '@/app/_constants/language'
import { SECTION_RESEARCH } from '@/app/_contents/SectionResearch'
import { parseText } from '@/app/_utils/parseText'
import React from 'react'
import SectionHeading from '../SectionHeading'

type Props = {
  language: Language
  sectionRef: React.RefObject<HTMLElement>
}

function SectionResearch({ language, sectionRef }: Props) {
  return (
    <section ref={sectionRef} id='Research' className='scroll-mt-24 py-10 sm:py-12'>
      <div className='space-y-8'>
        <SectionHeading>Research</SectionHeading>

        {[
          {
            subSection: 'Research Topic',
            data: SECTION_RESEARCH.topic[language],
          },
          {
            subSection: 'Publications',
            data: SECTION_RESEARCH.publications[language],
          },
        ].map(({ subSection, data }, subSectionIndex) => (
          <div key={subSectionIndex} className='space-y-4'>
            <h3 className='text-lg font-medium'>{subSection}</h3>

            {data.map(({ title, contents }, index) => (
              <div key={index} className='space-y-2'>
                <p className='text-[15px] font-medium leading-7'>{title}</p>
                {contents.map((content, contentIndex) => (
                  <p key={contentIndex} className='text-sm leading-6 text-fg-muted'>
                    {parseText(content)}
                  </p>
                ))}
              </div>
            ))}
          </div>
        ))}
      </div>
    </section>
  )
}

export default React.memo(SectionResearch)
