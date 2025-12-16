import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'

export default function StateLesson() {
  const [count, setCount] = useState(0)
  const [name, setName] = useState('React')
  const [items, setItems] = useState<string[]>(['Item 1', 'Item 2'])

  const addItem = () => {
    setItems([...items, `Item ${items.length + 1}`])
  }

  const removeItem = (index: number) => {
    setItems(items.filter((_, i) => i !== index))
  }

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>Comprendiendo el Hook useState</h1>
        <p>Aprende cómo añadir estado a componentes funcionales</p>
      </div>

      <section className="lesson-content-section">
        <h2>¿Qué es el Estado?</h2>
        <p>
          El estado son datos que pueden cambiar con el tiempo en tu componente. Cuando el estado cambia, 
          React automáticamente re-renderiza el componente para reflejar el nuevo estado. El 
          hook <code>useState</code> es la forma de añadir estado a componentes funcionales.
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Sintaxis Básica:</h2>
        <CodeBlock code={`const [value, setValue] = useState(initialValue)

// Ejemplos:
const [count, setCount] = useState(0)           // número
const [name, setName] = useState('Juan')        // string
const [visible, setVisible] = useState(true)    // booleano
const [items, setItems] = useState([])          // array`} />
      </section>

      <section className="lesson-content-section">
        <h2>Cómo Funciona useState:</h2>
        <ol>
          <li><strong>useState(initialValue)</strong> - Se llama con el valor inicial del estado</li>
          <li><strong>Retorna un array</strong> - [valorActual, funciónParaActualizarValor]</li>
          <li><strong>Llamar a setValue</strong> - Desencadena un re-render con el nuevo valor</li>
        </ol>
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 1: Contador Simple</h2>
        <div className="example-box">
          <p>Contador: <strong>{count}</strong></p>
          <button onClick={() => setCount(count + 1)}>Incrementar</button>
          <button onClick={() => setCount(count - 1)}>Decrementar</button>
          <button onClick={() => setCount(0)}>Reiniciar</button>
        </div>
        <CodeBlock code={`const [count, setCount] = useState(0)

return (
  <>
    <p>Contador: {count}</p>
    <button onClick={() => setCount(count + 1)}>Incrementar</button>
  </>
)`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 2: Estado de String</h2>
        <div className="example-box">
          <p>¡Hola, {name}!</p>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Ingresa un nombre"
          />
          <button onClick={() => setName('React')}>Reiniciar</button>
        </div>
        <CodeBlock code={`const [name, setName] = useState('React')

return (
  <>
    <p>¡Hola, {name}!</p>
    <input
      value={name}
      onChange={(e) => setName(e.target.value)}
    />
  </>
)`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 3: Estado de Array</h2>
        <div className="example-box">
          <button onClick={addItem}>Añadir Ítem</button>
          <ul>
            {items.map((item, index) => (
              <li key={index}>
                {item}
                <button onClick={() => removeItem(index)}>Eliminar</button>
              </li>
            ))}
          </ul>
        </div>
        <CodeBlock code={`const [items, setItems] = useState(['Ítem 1', 'Ítem 2'])

const addItem = () => {
  setItems([...items, \`Ítem \${items.length + 1}\`])
}

const removeItem = (index) => {
  setItems(items.filter((_, i) => i !== index))
}

return (
  <>
    <button onClick={addItem}>Añadir Ítem</button>
    <ul>
      {items.map((item, index) => (
        <li key={index}>{item}</li>
      ))}
    </ul>
  </>
)`} />
      </section>

      <section className="lesson-content-section">
        <h2>Reglas Importantes:</h2>
        <ul>
          <li>✅ Llama a los hooks en el nivel superior de tu componente</li>
          <li>✅ Usa un nuevo valor, no mutes el anterior</li>
          <li>✅ Para arrays/objetos, crea una nueva referencia: <code>[...array]</code>, <code>{'{...obj}'}</code></li>
          <li>❌ No llames a hooks dentro de bucles o condiciones</li>
          <li>❌ No llames a hooks desde funciones regulares</li>
        </ul>
      </section>
    </div>
  )
}
