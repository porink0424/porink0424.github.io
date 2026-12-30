'use client'

import Image from 'next/image'
import React, { useEffect, useState } from 'react'
import SnsIcons from '../SnsIcons'

function SectionTop() {
  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  return (
    <section className='-mt-16 flex min-h-screen flex-col justify-center py-16'>
      <div
        className={`transition-[opacity,transform] duration-700 ease-out ${
          mounted ? 'translate-y-0 opacity-100' : 'translate-y-3 opacity-0'
        }`}
      >
        <Image
          width={96}
          height={96}
          unoptimized
          priority
          src='/top.jpg'
          alt='Daichi Kato'
          className='h-20 w-20 rounded-full border border-line object-cover sm:h-24 sm:w-24'
        />
        <h1 className='mt-6 text-4xl font-semibold tracking-tight sm:text-6xl'>Daichi Kato</h1>
        <p className='mt-3 text-base text-fg-muted sm:text-lg'>
          Software Engineer at Preferred Networks, Tokyo
        </p>
        <div className='mt-6'>
          <SnsIcons />
        </div>
      </div>
    </section>
  )
}

export default React.memo(SectionTop)
