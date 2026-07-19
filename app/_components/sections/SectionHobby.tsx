import { Language } from '@/app/_constants/language'
import { SECTION_HOBBY } from '@/app/_contents/SectionHobby'
import { parseText } from '@/app/_utils/parseText'
import React from 'react'
import SectionHeading from '../SectionHeading'
import { ChevronDownIcon } from '../icons'

type Props = {
  language: Language
  sectionRef: React.RefObject<HTMLElement>
}

function SectionHobby({ language, sectionRef }: Props) {
  return (
    <section ref={sectionRef} id='Hobby' className='scroll-mt-24 py-16 sm:py-20'>
      <div className='space-y-12'>
        <SectionHeading>Hobby</SectionHeading>

        <div className='border-t border-line'>
          {SECTION_HOBBY.main[language].map(({ title, content }, index) => (
            <details key={index} className='group border-b border-line'>
              <summary className='flex cursor-pointer list-none items-center justify-between py-4 text-[15px] font-medium [&::-webkit-details-marker]:hidden'>
                {title}
                <ChevronDownIcon className='shrink-0 text-fg-subtle transition-transform duration-300 group-open:rotate-180' />
              </summary>
              <p className='pb-5 text-[15px] leading-7 text-fg-muted'>{parseText(content)}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  )
}

export default React.memo(SectionHobby)
