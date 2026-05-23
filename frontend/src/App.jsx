import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Menu from "./components/Menu";
import Consulta from "./components/Consulta";
import Registro from "./components/Registro"; // Este componente debería envolver a FormularioNuevo
import "./App.css";

function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Menu />} />
        <Route path="/consulta" element={<Consulta />} />
        <Route path="/registro" element={<Registro />} />
      </Routes>
    </Router>
  );
}

export default App;

