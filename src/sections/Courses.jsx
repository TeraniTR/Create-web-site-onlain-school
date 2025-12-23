export default function Courses() {
  const courses = [
    {
      title: 'Гуманитарный курс',
      text: 'Подготовка по русскому языку, литературе, истории и обществознанию для успешной сдачи экзаменов.',
    },
    {
      title: 'Физико-математический курс',
      text: 'Углубленное изучение математики, физики и информатики с упором на практику и решение задач.',
    },
    {
      title: 'Смешанный курс',
      text: 'Комбинированная программа для учеников, которым нужна подготовка по предметам разных направлений.',
    }
  ]

  return (
    <section id="courses" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-12 text-center">
          Наши образовательные курсы
        </h2>

        <div className="grid md:grid-cols-3 gap-8">
          {courses.map((course, i) => (
            <div
              key={i}
              className="bg-orange-500 text-white p-8 rounded-3xl flex flex-col"
            >
              <h3 className="text-xl font-semibold mb-4">
                {course.title}
              </h3>

              <p className="text-sm mb-6 flex-grow">
                {course.text}
              </p>

              <button className="bg-white text-orange-500 px-4 py-2 rounded-xl self-start">
                Подробнее
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

