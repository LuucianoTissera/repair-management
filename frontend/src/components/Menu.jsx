import React from "react";
import { useNavigate } from "react-router-dom";

export default function Menu() {
  const navigate = useNavigate();

  return (
    <div className="d-flex justify-content-center align-items-center vh-100 bg-light">
      <div
        className="card shadow-lg p-4"
        style={{ width: "25rem", borderRadius: "1rem" }}
      >
        <div className="card-body text-center">
          <h3 className="card-title mb-4">🏠 Bienvenidos a mi humilde APP</h3>
          <button
            className="btn btn-dark rounded-pill w-100 mb-3"
            onClick={() => navigate("/consulta")}
          >
            📝Consultar Clientes
          </button>
          <button
            className="btn btn-dark rounded-pill w-100 mb-3"
            onClick={() => navigate("/registro")}
          >
            ➕ Agregar Nuevo Cliente
          </button>
          <button
            className="btn btn-dark rounded-pill w-100 mb-3"
            onClick={() => alert("¡Hasta luego!")}
          >
            🚪 Salir
          </button>
          <p
            className="text-center"
            style={{ fontStyle: "italic", color: "#6c757d", marginTop: "2rem" }}
          >
            © 2025 by Luciano Tissera · DDS
          </p>
        </div>
      </div>
    </div>
  );
}
