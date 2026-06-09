import { Link } from "react-router-dom";
import { ShieldAlert, Home } from "lucide-react";

function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>📚 Cyber Wiki</h2>

      <Link to="/">
        <Home size={18} />
        Inicio
      </Link>

      <Link to="/xss">
        <ShieldAlert size={18} />
        Ataque XSS
      </Link>
    </aside>
  );
}

export default Sidebar;