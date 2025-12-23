export default function Teachers() {
  const teachers = [
    {
      name: 'Ольга Сергеевна',
      text: 'Преподаватель русского языка и литературы с опытом более 10 лет. Подготовила сотни учеников к экзаменам.'
    },
    {
      name: 'Алексей Владимирович',
      text: 'Преподаватель математики и физики. Помогает ученикам понять сложные темы простым языком.'
    },
    {
      name: 'Екатерина Андреевна',
      text: 'Преподаватель истории и обществознания. Специализируется на подготовке к ЕГЭ и ОГЭ.'
    }
  ]

  return (
    <section id="teachers" className="py-20">
      <div className="max-w-7xl mx-auto px-6">
        <h2 className="text-2xl font-bold mb-12">
          Наши преподаватели
        </h2>

        <div className="grid md:grid-cols-3 gap-6">
          {teachers.map((teacher, i) => (
            <div
              key={i}
              className="bg-gray-100 p-6 rounded-3xl flex flex-col"
            >
              <h3 className="font-semibold mb-2">
                {teacher.name}
              </h3>

              <p className="text-gray-600 text-sm mb-6 flex-grow">
                {teacher.text}
              </p>

              <button className="bg-orange-500 text-white px-4 py-2 rounded-xl self-start">
                Записаться
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

