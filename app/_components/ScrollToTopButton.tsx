'use client'

import React from 'react'
import { useScrolled } from '../_hooks/useScrolled'
import { ArrowUpIcon } from './icons'

function ScrollToTop() {
  const scrolled = useScrolled()

  return (
    <button
      type='button'
      aria-label='Scroll to top'
      tabIndex={scrolled ? 0 : -1}
      onClick={() => {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      }}
      className={`fixed bottom-6 right-6 z-40 flex h-11 w-11 items-center justify-center rounded-full border border-line bg-white text-fg-muted shadow-sm transition-[opacity,color] hover:text-fg ${
        scrolled ? 'opacity-100' : 'pointer-events-none opacity-0'
      }`}
    >
      <ArrowUpIcon size={18} />
    </button>
  )
}

export default React.memo(ScrollToTop)
