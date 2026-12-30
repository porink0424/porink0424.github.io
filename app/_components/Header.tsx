'use client'

import { useAtom, useAtomValue } from 'jotai'
import Image from 'next/image'
import React, { useCallback } from 'react'
import { activeSectionAtom, menuOpenAtom } from '../_stores/atoms'
import { SECTIONS } from '../_constants/sections'
import { useScrolled } from '../_hooks/useScrolled'
import LanguageSwitcher from './LanguageSwitcher'
import { MenuIcon } from './icons'

function Header() {
  const activeSection = useAtomValue(activeSectionAtom)
  const [open, setOpen] = useAtom(menuOpenAtom)
  const scrolled = useScrolled()

  const openMenu = useCallback(() => {
    setOpen(true)
  }, [setOpen])

  return (
    <header
      className={`fixed inset-x-0 top-0 z-40 bg-white/80 backdrop-blur transition-colors ${
        scrolled ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className='mx-auto flex h-16 max-w-2xl items-center justify-between px-6'>
        <button
          type='button'
          onClick={() => {
            window.scrollTo({ top: 0, behavior: 'smooth' })
          }}
          className='flex items-center gap-3'
        >
          <Image
            width={36}
            height={36}
            unoptimized
            loading='eager'
            src='/top.jpg'
            alt='Daichi Kato'
            className='h-9 w-9 rounded-full border border-line object-cover'
          />
          <span className='text-sm font-semibold tracking-tight'>Daichi Kato</span>
        </button>

        <div className='flex items-center gap-4'>
          <nav className='hidden items-center gap-1 md:flex'>
            {SECTIONS.map((text, index) => (
              <a
                key={text}
                href={`#${text}`}
                className={`relative px-2.5 py-1.5 text-sm transition-colors hover:text-fg ${
                  activeSection === index
                    ? 'text-fg after:absolute after:inset-x-2.5 after:-bottom-px after:h-px after:bg-fg'
                    : 'text-fg-subtle'
                }`}
              >
                {text}
              </a>
            ))}
          </nav>

          <LanguageSwitcher />

          <button
            type='button'
            aria-label='Open menu'
            aria-expanded={open}
            onClick={openMenu}
            className='text-fg-muted transition-colors hover:text-fg md:hidden'
          >
            <MenuIcon />
          </button>
        </div>
      </div>
    </header>
  )
}

export default React.memo(Header)
