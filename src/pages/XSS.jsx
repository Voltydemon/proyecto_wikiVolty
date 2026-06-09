import Sidebar from "../Components/Sidebar.jsx";

function XSS() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">

        <h1>Cross-Site Scripting (XSS)</h1>

        <h2>¿Qué es?</h2>

        <p>
          XSS es una vulnerabilidad que permite
          inyectar código JavaScript malicioso
          en una página web.
        </p>

        <h2>Causa raíz</h2>

        <p>
          Ocurre cuando una aplicación muestra
          contenido sin escapar correctamente.
        </p>

        <h2>Daños</h2>

        <ul>
          <li>Robo de cookies</li>
          <li>Secuestro de sesiones</li>
          <li>Robo de credenciales</li>
          <li>Redirecciones maliciosas</li>
        </ul>

        <h2>Tipos de XSS</h2>

        <h3>XSS Reflejado</h3>
        <p>El ataque viaja en la URL.</p>

        <h3>XSS Almacenado</h3>
        <p>El código se guarda en la base de datos.</p>

        <h3>XSS DOM</h3>
        <p>La vulnerabilidad ocurre en el navegador.</p>

        <h2>Defensas</h2>

        <ul>
          <li>Escapar la salida</li>
          <li>Sanitizar entradas</li>
          <li>Content Security Policy (CSP)</li>
          <li>Frameworks modernos como React</li>
        </ul>

      </main>
    </div>
  );
}

export default XSS;