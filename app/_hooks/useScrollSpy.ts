import { RefObject, useEffect, useState } from 'react'

/**
 * ビューポート中央の水平線と交差しているセクションのindexを返す
 */
export function useScrollSpy(sectionRefs: RefObject<HTMLElement>[]): number | undefined {
  const [activeSection, setActiveSection] = useState<number | undefined>(undefined)

  useEffect(() => {
    const elements = sectionRefs
      .map((ref) => ref.current)
      .filter((el): el is HTMLElement => el !== null)
    if (elements.length === 0) return undefined

    const visible = new Set<Element>()
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) visible.add(entry.target)
          else visible.delete(entry.target)
        })
        const index = elements.findIndex((el) => visible.has(el))
        if (index !== -1) setActiveSection(index)
      },
      { rootMargin: '-50% 0px -50% 0px' },
    )
    elements.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [sectionRefs])

  return activeSection
}
