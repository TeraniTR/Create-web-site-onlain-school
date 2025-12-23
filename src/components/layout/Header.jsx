import { useState } from 'react'
import { Menu, X } from 'lucide-react'

export default function Header() {
  const [open, setOpen] = useState(false)

  const links = [
    { name: 'Курсы', href: '#courses' },
    { name: 'Отзывы', href: '#reviews' },
    { name: 'Преподаватели', href: '#teachers' },
    { name: 'Контакты', href: '#contacts' },
  ]

  return (
    <header className="border-b bg-white sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* ЛОГО */}
        <span className="font-bold text-lg">UpSmart</span>

        {/* DESKTOP */}
        <nav className="hidden md:flex gap-8">
          {links.map(link => (
            <a
              key={link.name}
              href={link.href}
              className="text-gray-600 hover:text-orange-500 transition"
            >
              {link.name}
            </a>
          ))}
        </nav>

        {/* BURGER */}
        <button
          onClick={() => setOpen(!open)}
          className="md:hidden"
          aria-label="Меню"
        >
          {open ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* MOBILE MENU */}
      {open && (
        <div className="md:hidden fixed inset-0 bg-black/40">
          <div className="bg-white w-64 h-full p-6">
            <nav className="flex flex-col gap-6 text-lg">
              {links.map(link => (
                <a
                  key={link.name}
                  href={link.href}
                  onClick={() => setOpen(false)}
                  className="hover:text-orange-500"
                >
                  {link.name}
                </a>
              ))}
            </nav>
          </div>
        </div>
      )}
    </header>
  )
}
