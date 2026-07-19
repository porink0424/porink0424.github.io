import { useCallback, useSyncExternalStore } from 'react'

/**
 * matchMediaベースのメディアクエリフック
 * SSR時はundefinedを返し、hydration mismatchを避ける
 */
export function useMediaQuery(query: string): boolean | undefined {
  const subscribe = useCallback(
    (onStoreChange: () => void) => {
      const mql = window.matchMedia(query)
      mql.addEventListener('change', onStoreChange)
      return () => mql.removeEventListener('change', onStoreChange)
    },
    [query],
  )

  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(query).matches,
    () => undefined,
  )
}
