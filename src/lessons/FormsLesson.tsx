import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'

interface FormData {
  name: string
  email: string
  country: string
  interests: string[]
  subscribe: boolean
  message: string
}

export default function FormsLesson() {
  const [simpleInput, setSimpleInput] = useState('')
  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    country: '',
    interests: [],
    subscribe: false,
    message: '',
  })
  const [submitted, setSubmitted] = useState(false)

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    const target = e.target as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    const { name, value } = target
    const type = (target as HTMLInputElement).type
    
    if (type === 'checkbox') {
      const checked = (target as HTMLInputElement).checked
      setFormData(prev => ({
        ...prev,
        [name]: checked
      }))
    } else {
      setFormData(prev => ({
        ...prev,
        [name]: value
      }))
    }
  }

  const handleInterestsChange = (interest: string) => {
    setFormData(prev => ({
      ...prev,
      interests: prev.interests.includes(interest)
        ? prev.interests.filter(i => i !== interest)
        : [...prev.interests, interest]
    }))
  }

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
    console.log('Form submitted:', formData)
  }

  const resetForm = () => {
    setFormData({
      name: '',
      email: '',
      country: '',
      interests: [],
      subscribe: false,
      message: '',
    })
    setSubmitted(false)
  }

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>Manejo de Formularios en React</h1>
        <p>Aprende cómo crear y gestionar entradas de formularios</p>
      </div>

      <section className="lesson-content-section">
        <h2>Componentes Controlados vs No Controlados</h2>
        <p>
          En React, los elementos de formulario pueden ser controlados o no controlados. Los datos de un componente 
          controlado son manejados por el estado de React. Un componente no controlado almacena su propio estado.
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Componentes Controlados (Recomendado):</h2>
        <CodeBlock code={`// Controlled component - React controls the input
const [name, setName] = useState('')

return (
  <input
    type="text"
    value={name}
    onChange={(e) => setName(e.target.value)}
    placeholder="Enter your name"
  />
)`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 1: Entrada Simple</h2>
        <div className="example-box">
          <label>
            Nombre:
            <input
              type="text"
              value={simpleInput}
              onChange={(e) => setSimpleInput(e.target.value)}
              placeholder="Escribe tu nombre..."
              style={{ marginLeft: '10px', padding: '5px' }}
            />
          </label>
          <p style={{ marginTop: '10px' }}>
            Escribiste: <strong>{simpleInput || '(nada aún)'}</strong>
          </p>
        </div>
        <CodeBlock code={`const [name, setName] = useState('')

<input
  type="text"
  value={name}
  onChange={(e) => setName(e.target.value)}
  placeholder="Enter your name"
/>`} />
      </section>

      <section className="lesson-content-section">
        <h2>Diferentes Tipos de Entrada:</h2>
        <CodeBlock code={`// Text input
<input type="text" value={value} onChange={handleChange} />

// Number input
<input type="number" value={age} onChange={handleChange} />

// Email input
<input type="email" value={email} onChange={handleChange} />

// Checkbox
<input type="checkbox" checked={agree} onChange={handleChange} />

// Radio button
<input type="radio" name="option" value="yes" onChange={handleChange} />

// Select dropdown
<select value={country} onChange={handleChange}>
  <option value="">Select...</option>
  <option value="usa">USA</option>
</select>

// Textarea
<textarea value={message} onChange={handleChange} />`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 2: Formulario Completo</h2>
        <div className="example-box">
          {submitted ? (
            <div style={{ padding: '15px', backgroundColor: '#d4edda', borderRadius: '4px' }}>
              <h4>¡Formulario Enviado Exitosamente! ✓</h4>
              <p><strong>Nombre:</strong> {formData.name}</p>
              <p><strong>Correo:</strong> {formData.email}</p>
              <p><strong>País:</strong> {formData.country}</p>
              <p><strong>Intereses:</strong> {formData.interests.join(', ') || 'Ninguno'}</p>
              <p><strong>Suscribirse:</strong> {formData.subscribe ? 'Sí' : 'No'}</p>
              <p><strong>Mensaje:</strong> {formData.message}</p>
              <button onClick={resetForm}>Llenar Otro Formulario</button>
            </div>
          ) : (
            <form onSubmit={handleSubmit}>
              <div style={{ marginBottom: '15px' }}>
                <label>
                  Nombre:
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    required
                    style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
                  />
                </label>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>
                  Correo:
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleInputChange}
                    required
                    style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
                  />
                </label>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>
                  País:
                  <select
                    name="country"
                    value={formData.country}
                    onChange={handleInputChange}
                    style={{ marginLeft: '10px', padding: '5px', width: '200px' }}
                  >
                    <option value="">Selecciona un país</option>
                    <option value="usa">Estados Unidos</option>
                    <option value="uk">Reino Unido</option>
                    <option value="canada">Canadá</option>
                    <option value="australia">Australia</option>
                  </select>
                </label>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>Intereses:</label>
                <div>
                  {['React', 'JavaScript', 'TypeScript', 'Web Design'].map(interest => (
                    <label key={interest} style={{ marginRight: '15px' }}>
                      <input
                        type="checkbox"
                        checked={formData.interests.includes(interest)}
                        onChange={() => handleInterestsChange(interest)}
                        style={{ marginRight: '5px' }}
                      />
                      {interest}
                    </label>
                  ))}
                </div>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>
                  <input
                    type="checkbox"
                    name="subscribe"
                    checked={formData.subscribe}
                    onChange={handleInputChange}
                    style={{ marginRight: '5px' }}
                  />
                  Suscribirse al boletín
                </label>
              </div>

              <div style={{ marginBottom: '15px' }}>
                <label>
                  Mensaje:
                  <textarea
                    name="message"
                    value={formData.message}
                    onChange={handleInputChange}
                    style={{ marginLeft: '10px', padding: '5px', width: '200px', height: '100px' }}
                  />
                </label>
              </div>

              <button type="submit" style={{ padding: '8px 15px', cursor: 'pointer' }}>Enviar</button>
            </form>
          )}
        </div>
        <CodeBlock code={`const [formData, setFormData] = useState({
  name: '',
  email: '',
  country: '',
  subscribe: false,
})

const handleChange = (e) => {
  const { name, value, type, checked } = e.target
  setFormData(prev => ({
    ...prev,
    [name]: type === 'checkbox' ? checked : value
  }))
}

const handleSubmit = (e) => {
  e.preventDefault()
  console.log(formData)
}

<form onSubmit={handleSubmit}>
  <input
    name="name"
    value={formData.name}
    onChange={handleChange}
  />
  <button type="submit">Submit</button>
</form>`} />
      </section>

      <section className="lesson-content-section">
        <h2>Patrones de Formularios:</h2>

        <h3>Patrón 1: Objeto de Estado Único</h3>
        <CodeBlock code={`const [form, setForm] = useState({
  name: '',
  email: '',
  age: ''
})

const handleChange = (e) => {
  const { name, value } = e.target
  setForm(prev => ({
    ...prev,
    [name]: value
  }))
}`} />

        <h3>Patrón 2: Múltiples Estados</h3>
        <CodeBlock code={`const [name, setName] = useState('')
const [email, setEmail] = useState('')
const [age, setAge] = useState('')

// More verbose but can be clearer`} />

        <h3>Patrón 3: Validación de Formularios</h3>
        <CodeBlock code={`const [email, setEmail] = useState('')
const [error, setError] = useState('')

const handleEmailChange = (e) => {
  const value = e.target.value
  setEmail(value)
  
  if (!value.includes('@')) {
    setError('Invalid email')
  } else {
    setError('')
  }
}`} />
      </section>

      <section className="lesson-content-section">
        <h2>Conceptos Importantes:</h2>
        <ul>
          <li><strong>event.preventDefault():</strong> Previene la recarga de la página al enviar el formulario</li>
          <li><strong>Componentes controlados:</strong> React gestiona el valor de la entrada a través del estado</li>
          <li><strong>onChange:</strong> Se llama cada vez que cambia la entrada</li>
          <li><strong>value/checked:</strong> Estado actual reflejado en la entrada</li>
          <li><strong>Validación:</strong> Verifica y muestra errores antes de enviar</li>
        </ul>
      </section>

      <section className="lesson-content-section">
        <h2>Mejores Prácticas:</h2>
        <ul>
          <li>✅ Usa componentes controlados para mejor control</li>
          <li>✅ Valida los datos del formulario antes de enviarlos</li>
          <li>✅ Usa nombres únicos para las entradas del formulario</li>
          <li>✅ Muestra mensajes de error claros</li>
          <li>✅ Usa tipos de entrada apropiados (email, number, etc.)</li>
          <li>❌ No almacenes datos del formulario en localStorage innecesariamente</li>
          <li>❌ No envíes formularios sin validación</li>
        </ul>
      </section>
    </div>
  )
}
