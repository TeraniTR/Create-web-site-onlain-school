import { GraduationCap } from 'lucide-react'

export default function Hero() {
  return (
    <section id="hero" className="py-20">

      <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 items-center gap-12">
      <div>
      <h1 className="text-4xl font-bold mb-6">
      Онлайн-школа <span className="text-orange-500">UpSmart</span>
    </h1>

    <p className="text-gray-600 mb-8 max-w-md">
    UpSmart — это современная онлайн-школа, которая помогает школьникам
    уверенно подготовиться к экзаменам, улучшить знания и поступить в
    ведущие вузы страны. Мы совмещаем опыт преподавателей и удобный формат
    онлайн-обучения.
    </p>
        <button className="bg-orange-500 text-white px-6 py-3 rounded-xl">
        Записаться на бесплатное занятие
        </button>
        </div>
        <GraduationCap size={120} className="mx-auto text-blue-500" />
      </div>
    </section>
  )
}
