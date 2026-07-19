import type { Metadata } from 'next'
import './globals.css'
import Header from './_components/Header'
import Footer from './_components/Footer'
import Providers from './providers'
import Menu from './_components/Menu'
import { inter, notoSansJp } from './_utils/fonts'

export const metadata: Metadata = {
  title: 'Daichi Kato',
  description: "Daichi Kato's personal website",
}

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang='ja' className={`${inter.variable} ${notoSansJp.variable}`}>
      <head>
        <meta charSet='utf-8' />
        <meta property='og:site_name' content="Daichi Kato's Portfolio" />
        <meta property='og:title' content="Daichi Kato's Portfolio" />
        <meta property='og:url' content='https://porink0424.github.io/' />
        <meta property='og:type' content='website' />
        <meta property='og:image' content='https://porink0424.github.io/og-image.png' />
        <meta name='twitter:card' content='summary_large_image' />
      </head>
      <body className='bg-bg font-sans text-fg antialiased'>
        <Providers>
          <Header />
          <main className='pt-16'>{children}</main>
          <Footer />
          <Menu />
        </Providers>
      </body>
    </html>
  )
}
