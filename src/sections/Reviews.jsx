import { useRef } from 'react'
import { useReviewsAnimation } from '../hooks/useReviewsAnimation'

export default function Reviews() {
  const ref = useRef(null)
  useReviewsAnimation(ref)

  const reviews = [
    {
      text: 'Благодаря занятиям в UpSmart я смогла уверенно сдать экзамены и поступить в университет. Объясняют очень понятно.',
      author: 'Анна, 11 класс'
    },
    {
      text: 'Отличная онлайн-школа! Преподаватели всегда на связи, помогают разобраться даже в сложных темах.',
      author: 'Илья, 10 класс'
    },
    {
      text: 'Занятия проходят интересно, материал структурированный, а результаты стали заметны уже через месяц.',
      author: 'Мария, выпускница'
    }
  ]

  return (
    <section id="reviews" className="bg-orange-50 py-16">
      <div ref={ref} className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-10">
          Отзывы наших учеников
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {reviews.map((review, i) => (
            <div
              key={i}
              className="review bg-white p-6 rounded-2xl shadow hover:shadow-lg transition"
            >
              <p className="mb-4 text-gray-700">
                {review.text}
              </p>
              <span className="text-sm text-gray-500">
                — {review.author}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

