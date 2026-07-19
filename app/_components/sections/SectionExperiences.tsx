import { Language } from '@/app/_constants/language'
import { SECTION_EXPERIENCES } from '@/app/_contents/SectionExperiences'
import { parseText } from '@/app/_utils/parseText'
import React from 'react'
import SectionHeading from '../SectionHeading'
import { ArrowUpRightIcon } from '../icons'

type Props = {
  language: Language
  sectionRef: React.RefObject<HTMLElement>
}

function SectionExperiences({ language, sectionRef }: Props) {
  return (
    <section ref={sectionRef} id='Experiences' className='scroll-mt-24 py-16 sm:py-20'>
      <div className='space-y-12'>
        <SectionHeading>Experiences</SectionHeading>

        <div className='space-y-6'>
          <h3 className='text-lg font-medium'>Featured Work</h3>
          <div className='grid gap-x-6 gap-y-10 sm:grid-cols-2'>
            {SECTION_EXPERIENCES.main[language].map(({ title, content }, index) => (
              <a
                key={index}
                href={SECTION_EXPERIENCES.main.common[index].link}
                target='_blank'
                rel='noopener noreferrer'
                className='group block'
              >
                <div className='aspect-video overflow-hidden rounded-lg border border-line'>
                  <img
                    src={SECTION_EXPERIENCES.main.common[index].src}
                    alt={SECTION_EXPERIENCES.main.common[index].alt}
                    className='h-full w-full object-cover transition-transform duration-500 ease-out group-hover:scale-[1.03]'
                  />
                </div>
                <p className='mt-3 flex items-center gap-1 text-[15px] font-medium transition-colors group-hover:text-accent'>
                  {title}
                  <ArrowUpRightIcon
                    size={14}
                    className='text-fg-subtle transition-colors group-hover:text-accent'
                  />
                </p>
                <p className='mt-1 text-sm leading-6 text-fg-muted'>{content}</p>
              </a>
            ))}
          </div>
        </div>

        {[
          {
            subSection: 'Internship',
            data: SECTION_EXPERIENCES.internship[language],
          },
          {
            subSection: 'Part-Time Job',
            data: SECTION_EXPERIENCES.partTimeJob[language],
          },
          {
            subSection: 'Personal Projects',
            data: SECTION_EXPERIENCES.personalProjects[language],
          },
          {
            subSection: 'Educational Projects',
            data: SECTION_EXPERIENCES.educationalProjects[language],
          },
          {
            subSection: 'Hackathon',
            data: SECTION_EXPERIENCES.hackathon[language],
          },
        ].map(({ subSection, data }, subSectionIndex) => (
          <div key={subSectionIndex} className='space-y-2'>
            <h3 className='text-lg font-medium'>{subSection}</h3>
            <ul className='divide-y divide-line'>
              {data.map(({ title, period, content }, index) => (
                <li key={index} className='space-y-1 py-4'>
                  <div className='flex flex-col gap-0.5 sm:flex-row sm:items-baseline sm:justify-between'>
                    <p className='text-[15px] font-medium'>{title}</p>
                    <p className='text-sm text-fg-subtle tabular-nums sm:shrink-0 sm:pl-4'>
                      {period}
                    </p>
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
