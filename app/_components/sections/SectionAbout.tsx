import { Language } from '@/app/_constants/language'
import { SECTION_ABOUT } from '@/app/_contents/SectionAbout'
import React from 'react'
import { parseText } from '@/app/_utils/parseText'
import SnsIcons from '../SnsIcons'
import SectionHeading from '../SectionHeading'

type Props = {
  language: Language
  sectionRef: React.RefObject<HTMLElement>
}

function SectionAbout({ language, sectionRef }: Props) {
  return (
    <section ref={sectionRef} id='About' className='scroll-mt-24 py-10 sm:py-12'>
      <div className='space-y-8'>
        <SectionHeading>About</SectionHeading>

        <div className='space-y-4'>
          <h3 className='text-lg font-medium'>Profile</h3>
          <ul className='space-y-2 text-[15px] leading-7 text-fg-muted'>
            {SECTION_ABOUT.profile[language].map((text, index) => (
              <li key={index}>{parseText(text)}</li>
            ))}
          </ul>
          <SnsIcons />
        </div>

        {[
          { heading: 'History', entries: SECTION_ABOUT.history[language] },
          {
            heading: 'Honors & Awards',
            entries: SECTION_ABOUT.awards.map(({ period, title }) => ({
              period,
              title: title[language],
            })),
          },
        ].map(({ heading, entries }) => (
          <div key={heading} className='space-y-4'>
            <h3 className='text-lg font-medium'>{heading}</h3>
            <ol className='divide-y divide-line'>
              {entries.map(({ title, period }) => (
                <li
                  key={title}
                  className='grid grid-cols-1 py-2.5 sm:grid-cols-[10.5rem,1fr] sm:gap-4'
                >
                  <span className='text-sm leading-7 text-fg-subtle tabular-nums'>
                    {parseText(period)}
                  </span>
                  <span className='text-[15px] leading-7'>{parseText(title)}</span>
                </li>
              ))}
            </ol>
          </div>
        ))}

        <div className='space-y-6'>
          <h3 className='text-lg font-medium'>Skills</h3>
          {SECTION_ABOUT.skills[language].map(({ title, items }, index) => (
            <div key={index} className='space-y-2'>
              <p className='text-[15px] font-medium'>{title}</p>
              <ul className='flex flex-wrap gap-2'>
                {items.map((item, itemIndex) => (
                  <li
                    key={itemIndex}
                    className='rounded-full border border-line px-3 py-1 text-sm text-fg-muted'
                  >
                    {parseText(item)}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default React.memo(SectionAbout)
