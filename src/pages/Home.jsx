import Sidebar from "../Components/Sidebar.jsx";

function Home() {
  return (
    <div className="layout">
      <Sidebar />

      <main className="content">
        <h1>🛡️ Wiki de Seguridad Web</h1>

        <p>
          Bienvenido a la Wiki de Seguridad Web.
        </p>

        <p>
          Aquí encontrarás información sobre
          vulnerabilidades y ataques comunes.
        </p>

        <ul>
          <li>XSS</li>
          <li>SQL Injection</li>
          <li>CSRF</li>
          <li>Clickjacking</li>
        </ul>
      </main>
    </div>
  );
}

export default Home;