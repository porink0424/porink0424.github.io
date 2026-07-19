type SectionHeadingProps = {
  children: React.ReactNode
}

export default function SectionHeading({ children }: SectionHeadingProps) {
  return (
    <h2 className='text-2xl sm:text-3xl font-semibold tracking-tight text-fg'>{children}</h2>
  )
}
