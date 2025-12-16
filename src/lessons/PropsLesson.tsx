import CodeBlock from "../components/CodeBlock";

interface CardProps {
  title: string;
  description: string;
  color: string;
}

interface UserProps {
  name: string;
  age: number;
  city: string;
}

function Card({ title, description, color }: CardProps) {
  return (
    <div style={{ borderLeft: `4px solid ${color}`, padding: "10px" }}>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  );
}

function UserInfo({ name, age, city }: UserProps) {
  return (
    <div className="user-info-box">
      <p>
        <strong>Nombre:</strong> {name}
      </p>
      <p>
        <strong>Edad:</strong> {age}
      </p>
      <p>
        <strong>Ciudad:</strong> {city}
      </p>
    </div>
  );
}

export default function PropsLesson() {
  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>Comprendiendo las Props</h1>
        <p>Aprende cómo pasar datos a componentes hijo</p>
      </div>

      <section className="lesson-content-section">
        <h2>¿Qué son las Props?</h2>
        <p>
          Props (abreviatura de propiedades) son argumentos pasados a componentes de React.
          Son de solo lectura y te permiten pasar datos desde un componente padre
          a un componente hijo. Las Props habilitan la reutilización de componentes
          y el flujo de datos en aplicaciones React.
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Características Clave de las Props:</h2>
        <ul>
          <li>
            <strong>Solo lectura</strong> - Los componentes hijo no pueden modificar props
          </li>
          <li>
            <strong>Pasadas desde el padre</strong> - Solo el padre puede cambiar props
          </li>
          <li>
            <strong>Cualquier tipo</strong> - Pueden ser strings, números, booleanos,
            objetos, arrays, funciones
          </li>
          <li>
            <strong>Valores por defecto</strong> - Se pueden especificar valores por defecto si no se proporciona la prop
          </li>
        </ul>
      </section>

      <section className="lesson-content-section">
        <h2>Sintaxis Básica:</h2>
        <CodeBlock
          code={`// Definiendo un componente que recibe props
function Greeting(props) {
  return <h2>¡Hola, {props.name}!</h2>
}

// Usando el componente con props
<Greeting name="Alicia" />

// O con TypeScript (recomendado)
interface GreetingProps {
  name: string
}

function Greeting({ name }: GreetingProps) {
  return <h2>¡Hola, {name}!</h2>
}`}
        />
      </section>

      <section className="lesson-content-section">
        <h2>Props vs Estado:</h2>
        <table>
          <thead>
            <tr>
              <th>Props</th>
              <th>Estado</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Pasadas desde el padre</td>
              <td>Gestionadas dentro del componente</td>
            </tr>
            <tr>
              <td>Solo lectura</td>
              <td>Pueden ser cambiadas</td>
            </tr>
            <tr>
              <td>Usadas para comunicación descendente</td>
              <td>Usadas para datos internos</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 1: Pasando Múltiples Props</h2>
        <div className="example-box">
          <Card
            title="React"
            description="Una biblioteca de JavaScript para construir UIs con componentes"
            color="blue"
          />
          <Card
            title="TypeScript"
            description="JavaScript con sintaxis para tipos"
            color="green"
          />
          <Card
            title="Vite"
            description="Una herramienta de construcción rápida y moderna para desarrollo web"
            color="purple"
          />
        </div>
        <CodeBlock
          code={`interface CardProps {
  title: string
  description: string
  color: string
}

function Card({ title, description, color }: CardProps) {
  return (
    <div style={{ borderLeft: \`4px solid \${color}\` }}>
      <h4>{title}</h4>
      <p>{description}</p>
    </div>
  )
}

// Usando el componente:
<Card title="React" description="..." color="blue" />`}
        />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 2: Múltiples Tipos de Props</h2>
        <div className="example-box">
          <UserInfo name="Alicia" age={28} city="Nueva York" />
          <UserInfo name="Roberto" age={32} city="San Francisco" />
          <UserInfo name="Carlos" age={25} city="Austin" />
        </div>
        <CodeBlock
          code={`interface UserProps {
  name: string
  age: number
  city: string
}

function UserInfo({ name, age, city }: UserProps) {
  return (
    <>
      <p><strong>Nombre:</strong> {name}</p>
      <p><strong>Edad:</strong> {age}</p>
      <p><strong>Ciudad:</strong> {city}</p>
    </>
  )
}

// Usando el componente:
<UserInfo name="Alicia" age={28} city="Nueva York" />`}
        />
      </section>

      <section className="lesson-content-section">
        <h2>Patrones Comunes:</h2>
        <h3>Desestructurando Props:</h3>
        <CodeBlock
          code={`// En lugar de:
function Button(props) {
  return <button>{props.label}</button>
}

// Haz esto:
function Button({ label }: { label: string }) {
  return <button>{label}</button>
}`}
        />

        <h3>Props Children:</h3>
        <CodeBlock
          code={`interface BoxProps {
  children: React.ReactNode
}

function Box({ children }: BoxProps) {
  return <div className="box">{children}</div>
}

// Uso:
<Box>
  <p>Contenido dentro de la caja</p>
</Box>`}
        />
      </section>

      <section className="lesson-content-section">
        <h2>Mejores Prácticas:</h2>
        <ul>
          <li>✅ Usa TypeScript para definir tipos de props</li>
          <li>✅ Desestructura props para código más limpio</li>
          <li>✅ Documenta estructuras de props complejas</li>
          <li>✅ Mantén componentes reutilizables con props flexibles</li>
          <li>❌ No modifiques props dentro del componente hijo</li>
          <li>❌ No pases demasiadas props (prop drilling)</li>
        </ul>
      </section>
    </div>
  );
}
