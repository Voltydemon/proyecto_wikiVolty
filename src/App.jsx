import { BrowserRouter, Routes, Route } from "react-router-dom";

import Home from "./pages/Home";
import XSS from "./pages/XSS";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/xss" element={<XSS />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
