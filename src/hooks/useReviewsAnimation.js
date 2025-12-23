import { useEffect } from 'react'

export function useReviewsAnimation(ref) {
  useEffect(() => {
    if (!ref.current) return

    const cards = ref.current.querySelectorAll('.review')

    const observer = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add(
              'opacity-100',
              'translate-y-0'
            )
          }
        })
      },
      { threshold: 0.2 }
    )

    cards.forEach(card => {
      card.classList.add(
        'opacity-0',
        'translate-y-6',
        'transition-all',
        'duration-700'
      )
      observer.observe(card)
    })

    return () => observer.disconnect()
  }, [ref])
}
