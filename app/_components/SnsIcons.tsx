import React from 'react'
import { LINK } from '../_constants/link'
import { GitHubIcon, GoogleScholarIcon, LinkedInIcon, XIcon } from './icons'

function SnsIcons() {
  return (
    <div className='flex items-center gap-5'>
      {[
        { link: LINK.GITHUB, label: 'GitHub', Icon: GitHubIcon },
        { link: LINK.TWITTER, label: 'X', Icon: XIcon },
        { link: LINK.LINKEDIN, label: 'LinkedIn', Icon: LinkedInIcon },
        { link: LINK.GOOGLE_SCHOLAR, label: 'Google Scholar', Icon: GoogleScholarIcon },
      ].map(({ link, label, Icon }) => (
        <a
          key={label}
          href={link}
          target='_blank'
          rel='noopener noreferrer'
          aria-label={label}
          className='text-fg-subtle hover:text-fg transition-colors'
        >
          <Icon size={20} />
        </a>
      ))}
    </div>
  )
}

export default React.memo(SnsIcons)
