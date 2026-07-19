import React from 'react'
import SnsIcons from './SnsIcons'
import { SECTIONS } from '../_constants/sections'

function Footer() {
  return (
    <footer className='border-t border-line bg-bg-subtle'>
      <div className='mx-auto flex max-w-2xl flex-col items-center gap-5 px-6 py-10'>
        <nav className='flex flex-wrap items-center justify-center gap-x-8 gap-y-2'>
          {SECTIONS.map((text) => (
            <a
              key={text}
              href={`#${text}`}
              className='text-sm text-fg-muted transition-colors hover:text-fg'
            >
              {text}
            </a>
          ))}
        </nav>

        <SnsIcons />

        <p className='text-xs text-fg-subtle'>© 2023–{new Date().getFullYear()} Daichi Kato</p>
      </div>
    </footer>
  )
}

export default React.memo(Footer)
