'use client'

import { useAtomValue } from 'jotai'
import { useRouter } from 'next/navigation'
import React from 'react'
import { languageAtom } from '../_stores/atoms'
import { LANGUAGES_DISPLAY } from '../_constants/language'
import { PARAMS } from '../_constants/params'

function LanguageSwitcher() {
  const language = useAtomValue(languageAtom)
  const router = useRouter()

  return (
    <div
      role='group'
      aria-label='Language'
      className='flex items-center rounded-full border border-line p-0.5 text-xs font-medium'
    >
      {Object.entries(LANGUAGES_DISPLAY).map(([languageKey, languageDisplay]) => (
        <button
          key={languageKey}
          type='button'
          aria-pressed={language === languageKey}
          onClick={() => {
            router.push(`?${PARAMS.LANG}=${languageKey}`)
          }}
          className={`rounded-full px-2.5 py-1 transition-colors ${
            language === languageKey ? 'bg-fg text-white' : 'text-fg-muted hover:text-fg'
          }`}
        >
          {languageDisplay}
        </button>
      ))}
    </div>
  )
}

export default React.memo(LanguageSwitcher)
