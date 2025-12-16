export default function HomePage() {
  return (
    <div className="lesson">
      <div className="lesson-header">
        <h1>¡Bienvenido a la Aplicación de Aprendizaje React! 🚀</h1>
        <p>Aprende los fundamentos de React a través de ejemplos interactivos</p>
      </div>

      <section className="lesson-content-section">
        <h2>¿Qué es React?</h2>
        <p>
          React es una biblioteca de JavaScript para construir interfaces de usuario usando componentes. 
          Hace que construir UIs interactivas sea sencillo al gestionar el estado y las actualizaciones 
          de renderizado de forma eficiente.
        </p>
      </section>

      <section className="lesson-content-section">
        <h2>Conceptos Clave que Aprenderás:</h2>
        <div className="concepts-grid">
          <div className="concept-card">
            <h3>🎯 Estado (useState)</h3>
            <p>Aprende cómo gestionar datos del componente que pueden cambiar con el tiempo</p>
          </div>
          <div className="concept-card">
            <h3>📦 Props</h3>
            <p>Comprende cómo pasar datos de componentes padre a componentes hijo</p>
          </div>
          <div className="concept-card">
            <h3>⚡ Efectos (useEffect)</h3>
            <p>Domina los efectos secundarios y la gestión del ciclo de vida de componentes</p>
          </div>
          <div className="concept-card">
            <h3>❓ Renderizado Condicional</h3>
            <p>Aprende diferentes técnicas para mostrar elementos condicionalmente</p>
          </div>
          <div className="concept-card">
            <h3>📝 Listas y Keys</h3>
            <p>Descubre cómo renderizar listas eficientemente con las keys apropiadas</p>
          </div>
          <div className="concept-card">
            <h3>📝 Formularios</h3>
            <p>Gestiona envíos de formularios y componentes controlados</p>
          </div>
        </div>
      </section>

      <section className="lesson-content-section">
        <h2>Cómo Usar Esta Aplicación:</h2>
        <ol>
          <li>Haz clic en cualquier lección en la barra de navegación superior</li>
          <li>Lee la explicación y comprende el concepto</li>
          <li>Prueba los ejemplos interactivos</li>
          <li>¡Experimenta y modifica el código para aprender más!</li>
        </ol>
      </section>

      <section className="lesson-content-section">
        <h2>Consejos para Aprender:</h2>
        <ul>
          <li>Cada lección incluye una explicación conceptual</li>
          <li>Los ejemplos interactivos muestran uso del mundo real</li>
          <li>Intenta comprender POR QUÉ funcionan las cosas, no solo CÓMO</li>
          <li>Experimenta con los ejemplos - cambia valores y observa qué sucede</li>
          <li>Revisa el código para comprender los patrones</li>
        </ul>
      </section>
    </div>
  )
}
