'use client'

import { useAtom } from 'jotai'
import React, { useCallback, useEffect } from 'react'
import { menuOpenAtom } from '../_stores/atoms'
import { SECTIONS } from '../_constants/sections'
import { CloseIcon } from './icons'

function Menu() {
  const [open, setOpen] = useAtom(menuOpenAtom)

  const closeMenu = useCallback(() => {
    setOpen(false)
  }, [setOpen])

  useEffect(() => {
    document.body.classList.toggle('overflow-hidden', open)
    return () => {
      document.body.classList.remove('overflow-hidden')
    }
  }, [open])

  return (
    <div
      aria-hidden={!open}
      className={`fixed inset-0 z-50 bg-white transition-opacity duration-300 md:hidden ${
        open ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <div className='mx-auto flex h-16 max-w-2xl items-center justify-end px-6'>
        <button
          type='button'
          aria-label='Close menu'
          onClick={closeMenu}
          className='text-fg-muted transition-colors hover:text-fg'
          tabIndex={open ? 0 : -1}
        >
          <CloseIcon />
        </button>
      </div>
      <nav className='mx-auto flex max-w-2xl flex-col px-6 pt-8'>
        {SECTIONS.map((text) => (
          <a
            key={text}
            href={`#${text}`}
            onClick={closeMenu}
            tabIndex={open ? 0 : -1}
            className='border-b border-line py-4 text-2xl font-semibold tracking-tight text-fg'
          >
            {text}
          </a>
        ))}
      </nav>
    </div>
  )
}

export default React.memo(Menu)
