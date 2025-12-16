import { useState } from 'react'
import CodeBlock from '../components/CodeBlock'

export default function ConditionalLesson() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)
  const [userRole, setUserRole] = useState<'guest' | 'user' | 'admin'>('guest')
  const [showDetails, setShowDetails] = useState(false)
  const [theme, setTheme] = useState<'light' | 'dark'>('light')

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>Renderizado Condicional en React</h1>
        <p>Aprende diferentes formas de renderizar elementos condicionalmente</p>
      </div>

      <section className="lesson-content-section">
        <h2>¿Qué es el Renderizado Condicional?</h2>
        <p>
          El renderizado condicional es mostrar u ocultar contenido basado en ciertas condiciones. 
          React te permite crear componentes distintos que encapsulan el comportamiento que necesitas, 
          y luego renderizar solo algunos de ellos dependiendo del estado de tu aplicación.
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Método 1: Sentencias If/Else</h2>
        <CodeBlock code={`function LoginComponent() {
  const [isLoggedIn, setIsLoggedIn] = useState(false)

  if (isLoggedIn) {
    return <div>¡Bienvenido de vuelta!</div>
  } else {
    return <div>Por favor inicia sesión</div>
  }
}`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 1: If/Else</h2>
        <div className="example-box">
          {isLoggedIn ? (
            <>
              <p>¡Bienvenido de vuelta! Has iniciado sesión.</p>
              <button onClick={() => setIsLoggedIn(false)}>Cerrar Sesión</button>
            </>
          ) : (
            <>
              <p>Por favor inicia sesión para continuar</p>
              <button onClick={() => setIsLoggedIn(true)}>Iniciar Sesión</button>
            </>
          )}
        </div>
        <CodeBlock code={`const [isLoggedIn, setIsLoggedIn] = useState(false)

if (isLoggedIn) {
  return <p>¡Bienvenido de vuelta!</p>
}
return <p>Por favor inicia sesión</p>`} />
      </section>

      <section className="lesson-content-section">
        <h2>Método 2: Operador Ternario (Más Común)</h2>
        <CodeBlock code={`// Formato: condición ? verdadero : falso
<div>
  {isLoggedIn ? <p>¡Bienvenido!</p> : <p>Por favor inicia sesión</p>}
</div>

// Ternario anidado
{score > 80 ? <p>¡Genial!</p> : score > 50 ? <p>Bien</p> : <p>Inténtalo de nuevo</p>}`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 2: Operador Ternario</h2>
        <div className="example-box">
          <div style={{
            padding: '20px',
            backgroundColor: theme === 'light' ? '#fff' : '#333',
            color: theme === 'light' ? '#000' : '#fff',
            borderRadius: '8px',
          }}>
            <p>Tema actual: {theme === 'light' ? '☀️ Claro' : '🌙 Oscuro'}</p>
            <button onClick={() => setTheme(theme === 'light' ? 'dark' : 'light')}>
              Cambiar Tema
            </button>
          </div>
        </div>
        <CodeBlock code={`const [theme, setTheme] = useState('light')

<div style={{
  backgroundColor: theme === 'light' ? '#fff' : '#333',
  color: theme === 'light' ? '#000' : '#fff'
}}>
  {theme === 'light' ? '☀️ Claro' : '🌙 Oscuro'}
</div>`} />
      </section>

      <section className="lesson-content-section">
        <h2>Método 3: AND Lógico (&&)</h2>
        <p>Muestra un elemento solo si la condición es verdadera (sin caso falso)</p>
        <CodeBlock code={`// Solo renderiza si la condición es verdadera
{isLoggedIn && <p>¡Has iniciado sesión!</p>}

// Nota: No uses así:
{isLoggedIn && "text"} // Renderiza "false" si es falso

// En su lugar usa:
{isLoggedIn && <p>Bienvenido</p>}`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 3: AND Lógico (&&)</h2>
        <div className="example-box">
          <label>
            <input
              type="checkbox"
              checked={showDetails}
              onChange={(e) => setShowDetails(e.target.checked)}
            />
            {' '}Mostrar Detalles
          </label>
          {showDetails && (
            <div style={{ marginTop: '10px', padding: '10px', backgroundColor: '#f0f0f0' }}>
              <p>¡Estos son los detalles ocultos!</p>
              <p>Los Hooks de React permiten que los componentes funcionales tengan estado y características del ciclo de vida.</p>
            </div>
          )}
        </div>
        <CodeBlock code={`const [showDetails, setShowDetails] = useState(false)

{showDetails && (
  <div>
    <p>¡El contenido oculto aparece aquí!</p>
  </div>
)}`} />
      </section>

      <section className="lesson-content-section">
        <h2>Método 4: Sentencia Switch</h2>
        <CodeBlock code={`function UserRole({ role }) {
  switch (role) {
    case 'admin':
      return <div>Panel de Administrador</div>
    case 'user':
      return <div>Panel de Usuario</div>
    default:
      return <div>Vista de Invitado</div>
  }
}`} />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 4: Sentencia Switch</h2>
        <div className="example-box">
          <div style={{ marginBottom: '10px' }}>
            <label>
              <input
                type="radio"
                name="role"
                value="guest"
                checked={userRole === 'guest'}
                onChange={() => setUserRole('guest')}
              />
              {' '}Invitado
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="user"
                checked={userRole === 'user'}
                onChange={() => setUserRole('user')}
              />
              {' '}Usuario
            </label>
            <label>
              <input
                type="radio"
                name="role"
                value="admin"
                checked={userRole === 'admin'}
                onChange={() => setUserRole('admin')}
              />
              {' '}Administrador
            </label>
          </div>

          <div style={{
            padding: '10px',
            backgroundColor: userRole === 'admin' ? '#ffe0e0' : userRole === 'user' ? '#e0e0ff' : '#f0f0f0',
            borderRadius: '4px'
          }}>
            {userRole === 'guest' && <p>👤 ¡Bienvenido, invitado! Crea una cuenta para ver más funciones.</p>}
            {userRole === 'user' && <p>👤 ¡Bienvenido, usuario! Tienes acceso a funciones básicas.</p>}
            {userRole === 'admin' && <p>👨‍💼 Acceso de administrador concedido. Puedes gestionar todas las funciones.</p>}
          </div>
        </div>
        <CodeBlock code={`const [userRole, setUserRole] = useState('guest')

switch (userRole) {
  case 'admin':
    return <p>Acceso de administrador concedido</p>
  case 'user':
    return <p>Funciones de usuario disponibles</p>
  default:
    return <p>Vista de invitado</p>
}`} />
      </section>

      <section className="lesson-content-section">
        <h2>Comparación de Métodos:</h2>
        <table>
          <thead>
            <tr>
              <th>Método</th>
              <th>Mejor Para</th>
              <th>Ejemplo</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>If/Else</td>
              <td>Múltiples condiciones, legibilidad</td>
              <td><code>if (x) return A; else return B;</code></td>
            </tr>
            <tr>
              <td>Ternario</td>
              <td>Condiciones simples verdadero/falso</td>
              <td><code>{'{x ? A : B}'}</code></td>
            </tr>
            <tr>
              <td>AND Lógico</td>
              <td>Mostrar/ocultar un solo elemento</td>
              <td><code>{'{x && <A />}'}</code></td>
            </tr>
            <tr>
              <td>Switch</td>
              <td>Muchos casos específicos</td>
              <td><code>switch(x) {'{case...}'}</code></td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="lesson-content-section">
        <h2>Mejores Prácticas:</h2>
        <ul>
          <li>✅ Mantén las condicionales simples y legibles</li>
          <li>✅ Extrae lógica compleja en funciones auxiliares</li>
          <li>✅ Usa if/else para múltiples ramas</li>
          <li>✅ Usa ternario para condiciones simples</li>
          <li>✅ Usa && solo cuando no necesitas un caso falso</li>
          <li>❌ No renderices valores booleanos directamente</li>
          <li>❌ No uses operadores ternarios profundamente anidados</li>
        </ul>
      </section>
    </div>
  )
}
