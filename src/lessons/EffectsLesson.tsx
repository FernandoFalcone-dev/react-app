import { useState, useEffect } from "react";
import CodeBlock from "../components/CodeBlock";

export default function EffectsLesson() {
  const [count, setCount] = useState(0);
  const [time, setTime] = useState(new Date().toLocaleTimeString());
  const [name, setName] = useState("");
  const [inputValue, setInputValue] = useState("");

  // Effect 1: Runs after every render
  useEffect(() => {
    document.title = `Count: ${count}`;
  }, [count]);

  // Effect 2: Runs once on mount
  useEffect(() => {
    const timer = setInterval(() => {
      setTime(new Date().toLocaleTimeString());
    }, 1000);

    // Cleanup function
    return () => clearInterval(timer);
  }, []);

  // Effect 3: Responds to input changes
  useEffect(() => {
    const timer = setTimeout(() => {
      if (inputValue.length > 0) {
        setName(inputValue);
      }
    }, 300);
    return () => clearTimeout(timer);
  }, [inputValue]);

  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>Comprendiendo el Hook useEffect</h1>
        <p>Aprende cómo gestionar efectos secundarios en componentes funcionales</p>
      </div>

      <section className="lesson-content-section">
        <h2>¿Qué es useEffect?</h2>
        <p>
          El hook <code>useEffect</code> te permite realizar efectos secundarios en
          componentes funcionales. Los efectos secundarios son operaciones como obtener datos,
          actualizar el DOM, configurar suscripciones o gestionar temporizadores. Reemplaza
          métodos del ciclo de vida como <code>componentDidMount</code>,
          <code>componentDidUpdate</code>, y <code>componentWillUnmount</code>
          .
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Sintaxis Básica:</h2>
        <CodeBlock
          code={`// Sin array de dependencias - se ejecuta después de CADA render
useEffect(() => {
  // Código del efecto secundario aquí
})

// Con array vacío - se ejecuta UNA VEZ después del render inicial (al montar)
useEffect(() => {
  // Se ejecuta solo una vez
}, [])

// Con dependencias - se ejecuta cuando las dependencias cambian
useEffect(() => {
  // Se ejecuta cuando 'count' o 'name' cambian
}, [count, name])`}
        />
      </section>

      <section className="lesson-content-section">
        <h2>Función de Limpieza:</h2>
        <p>
          Retorna una función desde useEffect para limpiar recursos como temporizadores,
          suscripciones o escuchadores de eventos.
        </p>
        <CodeBlock
          code={`useEffect(() => {
  const timer = setInterval(() => {
    console.log('tick')
  }, 1000)

  // Función de limpieza - se ejecuta antes de que el efecto se ejecute nuevamente o el componente se desmonte
  return () => clearInterval(timer)
}, [])`}
        />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 1: Actualizar Título del Documento</h2>
        <div className="example-box">
          <p>El título del documento cambia cuando el contador cambia (revisa la pestaña del navegador)</p>
          <p>
            Contador: <strong>{count}</strong>
          </p>
          <button onClick={() => setCount(count + 1)}>Incrementar</button>
          <button onClick={() => setCount(0)}>Reiniciar</button>
        </div>
        <CodeBlock
          code={`const [count, setCount] = useState(0)

useEffect(() => {
  document.title = \`Contador: \${count}\`
}, [count])  // Se ejecuta cuando count cambia`}
        />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 2: Temporizador con Limpieza</h2>
        <div className="example-box">
          <p>
            Hora Actual: <strong>{time}</strong>
          </p>
          <p>
            Observa cómo el temporizador inicia cuando el componente se monta y se detiene cuando
            se desmonta.
          </p>
          <p>¡Intenta navegar a otra lección y volver!</p>
        </div>
        <CodeBlock
          code={`const [time, setTime] = useState(new Date().toLocaleTimeString())

useEffect(() => {
  // Configurar intervalo al montar
  const timer = setInterval(() => {
    setTime(new Date().toLocaleTimeString())
  }, 1000)

  // Limpiar al desmontar
  return () => clearInterval(timer)
}, [])  // Array vacío = se ejecuta una vez al montar`}
        />
      </section>

      <section className="lesson-example">
        <h2>Ejemplo Interactivo 3: Array de Dependencias</h2>
        <div className="example-box">
          <input
            type="text"
            value={inputValue}
            onChange={(e) => setInputValue(e.target.value)}
            placeholder="Escribe algo..."
          />
          <p>
            Tu nombre: <strong>{name}</strong>
          </p>
          <p style={{ fontSize: "12px", color: "#666" }}>
            El efecto se ejecuta cuando inputValue cambia
          </p>
        </div>
        <CodeBlock
          code={`const [inputValue, setInputValue] = useState('')
const [name, setName] = useState('')

useEffect(() => {
  if (inputValue.length > 0) {
    setName(inputValue)
  }
}, [inputValue])  // Se ejecuta cuando inputValue cambia`}
        />
      </section>

      <section className="lesson-content-section">
        <h2>Casos de Uso Comunes:</h2>
        <ul>
          <li>
            <strong>Obtener datos:</strong> Cargar datos de una API cuando el componente
            se monta
          </li>
          <li>
            <strong>Configurar suscripciones:</strong> Suscribirse a fuentes de datos
            o eventos
          </li>
          <li>
            <strong>Gestionar temporizadores:</strong> Configurar intervalos o tiempos de espera
          </li>
          <li>
            <strong>Actualizar DOM:</strong> Actualizar manualmente propiedades del documento
          </li>
          <li>
            <strong>Limpieza:</strong> Cancelar solicitudes, eliminar escuchadores,
            limpiar temporizadores
          </li>
        </ul>
      </section>

      <section className="lesson-content-section">
        <h2>Guía de Array de Dependencias:</h2>
        <table>
          <thead>
            <tr>
              <th>Array de Dependencias</th>
              <th>Cuándo se Ejecuta el Efecto</th>
              <th>Caso de Uso</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Sin array</td>
              <td>Después de cada render</td>
              <td>Raramente usado, puede causar problemas de rendimiento</td>
            </tr>
            <tr>
              <td>
                <code>[]</code>
              </td>
              <td>Una vez después de montar</td>
              <td>Inicializar, obtener datos, configurar escuchadores</td>
            </tr>
            <tr>
              <td>
                <code>[value]</code>
              </td>
              <td>Cuando value cambia</td>
              <td>Reaccionar a cambios en props o estado</td>
            </tr>
          </tbody>
        </table>
      </section>

      <section className="lesson-content-section">
        <h2>Mejores Prácticas:</h2>
        <ul>
          <li>✅ Siempre incluye un array de dependencias</li>
          <li>✅ Limpia los efectos secundarios en la función de retorno</li>
          <li>✅ Lista todas las dependencias en el array</li>
          <li>✅ Mantén los efectos enfocados en una tarea</li>
          <li>❌ No olvides limpiar (fugas de memoria)</li>
          <li>❌ No pongas todo en un solo efecto</li>
        </ul>
      </section>
    </div>
  );
}
