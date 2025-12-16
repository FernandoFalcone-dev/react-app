import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'

interface Todo {
  id: number
  text: string
  completed: boolean
}

export default function ListsLesson() {
  const [todos, setTodos] = useState<Todo[]>([
    { id: 1, text: 'Learn React', completed: false },
    { id: 2, text: 'Build a project', completed: false },
    { id: 3, text: 'Master Hooks', completed: true },
  ])
  const [newTodo, setNewTodo] = useState('')
  const [filter, setFilter] = useState<'all' | 'completed' | 'active'>('all')

  const addTodo = () => {
    if (newTodo.trim()) {
      setTodos([...todos, {
        id: Date.now(),
        text: newTodo,
        completed: false
      }])
      setNewTodo('')
    }
  }

  const toggleTodo = (id: number) => {
    setTodos(todos.map(todo =>
      todo.id === id ? { ...todo, completed: !todo.completed } : todo
    ))
  }

  const deleteTodo = (id: number) => {
    setTodos(todos.filter(todo => todo.id !== id))
  }

  const filteredTodos = todos.filter(todo => {
    if (filter === 'completed') return todo.completed
    if (filter === 'active') return !todo.completed
    return true
  })

  const colors = ['#ff6b6b', '#4ecdc4', '#45b7d1', '#ffa502', '#95e1d3', '#f38181']

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>Renderizado de Listas con Keys</h1>
        <p>Aprende cómo renderizar arrays de forma eficiente en React</p>
      </div>

      <section className="lesson-content-section">
        <h2>Por Qué Importan las Keys</h2>
        <p>
          Las keys ayudan a React a identificar qué elementos han cambiado, sido agregados o eliminados. Esto ayuda 
          a React a optimizar los re-renderizados. Sin keys apropiadas, tus listas pueden experimentar errores relacionados 
          con el estado, el foco y la selección.
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Renderizado Básico de Listas:</h2>
        <CodeBlock code={`const items = ['Apple', 'Banana', 'Orange']

// Using map to render a list
return (
  <ul>
    {items.map((item, index) => (
      <li key={index}>{item}</li>
    ))}
  </ul>
)`} />
      </section>

      <section className="lesson-content-section">
        <h2>❌ ¡Evita Usar el Índice como Key!</h2>
        <p>
          Usar el índice del array como key puede causar problemas cuando los elementos se reordenan, agregan o eliminan:
        </p>
        <CodeBlock code={`// ❌ BAD - Don't use index as key
{items.map((item, index) => (
  <li key={index}>{item}</li>
))}

// ✅ GOOD - Use unique identifier
{items.map((item) => (
  <li key={item.id}>{item.name}</li>
))}`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 1: Lista Simple</h2>
        <div className="example-box">
          <div style={{ marginBottom: '10px' }}>
            <h4>Frutas Populares:</h4>
            <ul style={{ listStyle: 'none', padding: '0' }}>
              {['🍎 Apple', '🍌 Banana', '🍊 Orange', '🍇 Grapes', '🍓 Strawberry'].map((fruit, index) => (
                <li key={index} style={{ padding: '8px', margin: '5px 0', backgroundColor: '#f0f0f0', borderRadius: '4px' }}>
                  {fruit}
                </li>
              ))}
            </ul>
          </div>
        </div>
        <CodeBlock code={`const fruits = ['🍎 Apple', '🍌 Banana', '🍊 Orange', '🍇 Grapes']

<ul>
  {fruits.map((fruit, index) => (
    <li key={index}>{fruit}</li>
  ))}
</ul>`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 2: Objetos con IDs Únicos</h2>
        <div className="example-box">
          <h4>Lenguajes de Programación:</h4>
          <ul style={{ listStyle: 'none', padding: '0' }}>
            {[
              { id: 1, name: 'JavaScript', year: 1995 },
              { id: 2, name: 'Python', year: 1991 },
              { id: 3, name: 'TypeScript', year: 2012 },
              { id: 4, name: 'Rust', year: 2010 },
            ].map((lang) => (
              <li key={lang.id} style={{ padding: '10px', margin: '5px 0', backgroundColor: colors[lang.id % colors.length], color: 'white', borderRadius: '4px' }}>
                <strong>{lang.name}</strong> - Creado en {lang.year}
              </li>
            ))}
          </ul>
        </div>
        <CodeBlock code={`const languages = [
  { id: 1, name: 'JavaScript', year: 1995 },
  { id: 2, name: 'Python', year: 1991 },
]

{languages.map((lang) => (
  <li key={lang.id}>
    {lang.name} - {lang.year}
  </li>
))}`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 3: Lista de Tareas con Agregar/Eliminar</h2>
        <div className="example-box">
          <div style={{ marginBottom: '15px' }}>
            <input
              type="text"
              value={newTodo}
              onChange={(e) => setNewTodo(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addTodo()}
              placeholder="Agregar una nueva tarea..."
              style={{ padding: '8px', width: '200px', marginRight: '5px' }}
            />
            <button onClick={addTodo}>Agregar</button>
          </div>

          <div style={{ marginBottom: '10px' }}>
            <label style={{ marginRight: '15px' }}>
              <input
                type="radio"
                name="filter"
                value="all"
                checked={filter === 'all'}
                onChange={() => setFilter('all')}
              />
              {' '}Todas
            </label>
            <label style={{ marginRight: '15px' }}>
              <input
                type="radio"
                name="filter"
                value="active"
                checked={filter === 'active'}
                onChange={() => setFilter('active')}
              />
              {' '}Activas
            </label>
            <label>
              <input
                type="radio"
                name="filter"
                value="completed"
                checked={filter === 'completed'}
                onChange={() => setFilter('completed')}
              />
              {' '}Completadas
            </label>
          </div>

          <ul style={{ listStyle: 'none', padding: '0' }}>
            {filteredTodos.map((todo) => (
              <li key={todo.id} style={{
                padding: '10px',
                margin: '5px 0',
                backgroundColor: todo.completed ? '#d4edda' : '#fff3cd',
                borderRadius: '4px',
                display: 'flex',
                justifyContent: 'space-between',
                alignItems: 'center'
              }}>
                <div>
                  <input
                    type="checkbox"
                    checked={todo.completed}
                    onChange={() => toggleTodo(todo.id)}
                    style={{ marginRight: '10px' }}
                  />
                  <span style={{ textDecoration: todo.completed ? 'line-through' : 'none' }}>
                    {todo.text}
                  </span>
                </div>
                <button
                  onClick={() => deleteTodo(todo.id)}
                  style={{ backgroundColor: '#dc3545', color: 'white', border: 'none', padding: '5px 10px', borderRadius: '3px', cursor: 'pointer' }}
                >
                  Eliminar
                </button>
              </li>
            ))}
          </ul>
        </div>
        <CodeBlock code={`const [todos, setTodos] = useState([
  { id: 1, text: 'Learn React', completed: false },
])

const addTodo = () => {
  setTodos([...todos, {
    id: Date.now(),
    text: newTodo,
    completed: false
  }])
}

{todos.map((todo) => (
  <li key={todo.id}>
    {todo.text}
    <button onClick={() => deleteTodo(todo.id)}>Delete</button>
  </li>
))}`} />
      </section>

      <section className="lesson-content-section">
        <h2>Operaciones Comunes con Listas:</h2>

        <h3>Filtrar una Lista:</h3>
        <CodeBlock code={`const completed = todos.filter(todo => todo.completed)
const active = todos.filter(todo => !todo.completed)`} />

        <h3>Mapear para Transformar:</h3>
        <CodeBlock code={`const names = users.map(user => user.name)
const doubled = numbers.map(n => n * 2)`} />

        <h3>Encontrar un Elemento:</h3>
        <CodeBlock code={`const user = users.find(u => u.id === 5)
const firstCompleted = todos.find(t => t.completed)`} />

        <h3>Verificar Condiciones:</h3>
        <CodeBlock code={`const allCompleted = todos.every(t => t.completed)
const hasCompleted = todos.some(t => t.completed)`} />
      </section>

      <section className="lesson-content-section">
        <h2>Reglas para Keys:</h2>
        <ul>
          <li>✅ Siempre proporciona una key al renderizar listas</li>
          <li>✅ Usa identificadores únicos y estables (IDs de tus datos)</li>
          <li>✅ Las keys deben ser consistentes entre re-renderizados</li>
          <li>✅ Usa el índice como key solo para listas estáticas</li>
          <li>❌ Nunca generes keys dinámicamente (ej. Math.random())</li>
          <li>❌ No uses el índice si los elementos pueden reordenarse</li>
          <li>❌ No omitas keys ni uses keys inconsistentes</li>
        </ul>
      </section>

      <section className="lesson-content-section">
        <h2>Consejos de Rendimiento:</h2>
        <ul>
          <li>Usa <code>map()</code> para renderizar listas</li>
          <li>Usa <code>filter()</code> para mostrar/ocultar elementos</li>
          <li>Memoriza elementos de lista complejos con <code>React.memo()</code></li>
          <li>Mantén los elementos de lista como componentes puros</li>
          <li>Evita crear nuevos objetos dentro del render</li>
        </ul>
      </section>
    </div>
  )
}
