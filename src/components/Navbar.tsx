interface NavbarProps {
  currentLesson: string
  setCurrentLesson: (lesson: 'home' | 'state' | 'props' | 'effects' | 'conditional' | 'lists' | 'forms') => void
}

type LessonId = 'home' | 'state' | 'props' | 'effects' | 'conditional' | 'lists' | 'forms'

export default function Navbar({ currentLesson, setCurrentLesson }: NavbarProps) {
  const lessons: Array<{ id: LessonId; label: string }> = [
    { id: 'home', label: '🏠 Inicio' },
    { id: 'state', label: '🎯 Estado (useState)' },
    { id: 'props', label: '📦 Props' },
    { id: 'effects', label: '⚡ Efectos (useEffect)' },
    { id: 'conditional', label: '❓ Renderizado Condicional' },
    { id: 'lists', label: '📝 Listas y Keys' },
    { id: 'forms', label: '📝 Formularios' },
  ]

  return (
    <nav className="navbar">
      <div className="navbar-container">
        <h1 className="navbar-title">Aplicación de Aprendizaje React</h1>
        <ul className="navbar-menu">
          {lessons.map((lesson) => (
            <li key={lesson.id}>
              <button
                className={`nav-button ${currentLesson === lesson.id ? 'active' : ''}`}
                onClick={() => setCurrentLesson(lesson.id)}
              >
                {lesson.label}
              </button>
            </li>
          ))}
        </ul>
      </div>
    </nav>
  )
}
