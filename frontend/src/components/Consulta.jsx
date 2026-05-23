import React, { useEffect, useState } from "react";
import axios from "axios";
import EditarModelo from "./Edicion";
import { useNavigate } from "react-router-dom";

function Listado({ modelos, onEditar, onEliminar }) {
  return (
    <table className="table table-striped table-bordered">
      <thead className="table-dark">
        <tr>
          <th>ID</th>
          <th>DNI</th>
          <th>CALIFICACIÓN</th>
          <th>NOMBRE</th>
          <th>FRECUENTE</th>
          <th>Acciones</th>
        </tr>
      </thead>
      <tbody>
        {modelos.length === 0 && (
          <tr>
            <td colSpan="5" className="text-center">
              No hay resultados
            </td>
          </tr>
        )}
        {modelos.map((modelo) => (
          <tr key={modelo.Id}>
            <td>{modelo.Id}</td>
            <td>{modelo.Dni}</td>
            <td>{modelo.Calificacion}</td>
            <td>{modelo.NombreCompleto}</td>
            <td>{modelo.Frecuente ? "Sí" : "No"}</td>

            <td>
              <button
                className="btn btn-success btn-sm me-2"
                onClick={() => onEditar(modelo)}
              >
                Editar
              </button>
              <button
                className="btn btn-danger btn-sm"
                onClick={() => onEliminar(modelo.Id)}
              >
                Eliminar
              </button>
            </td>
          </tr>
        ))}
      </tbody>
    </table>
  );
}

export default function Consulta() {
  const [modelos, setModelos] = useState([]); 
  const [buscador, setBuscador] = useState("");
  const [error, setError] = useState(null); 
  const [modeloEditar, setModeloEditar] = useState(null); 
  const [mostrarModal, setMostrarModal] = useState(false); 

  const navigate = useNavigate();

  
  const recuperarLista = async () => {
    try {
      const res = await axios.get("http://localhost:3001/clientes");
      setModelos(res.data);
      setError(null);
    } catch {
      setError("Error al cargar los datos");
    }
  };

  const buscarClientes = async () => {
    if (buscador.trim() === "") {
      recuperarLista();
      return;
    }

    try {
      setError(null);
    
      if (/^\d+$/.test(buscador.trim())) {
        const res = await axios.get(
          `http://localhost:3001/clientes/${buscador.trim()}`
        );
        setModelos(res.data ? [res.data] : []);
      }
      
      else {
        const res = await axios.get(
          `http://localhost:3001/clientes?search=${encodeURIComponent(
            buscador.trim()
          )}`
        );
        setModelos(res.data);
      }
    } catch {
      setError("No se encontraron resultados");
      setModelos([]);
    }
  };

  
  useEffect(() => {
    recuperarLista();
  }, []);

  
  const handleActualizarBusqueda = (e) => setBuscador(e.target.value);
  const handleBuscar = (e) => {
    e.preventDefault();
    buscarClientes();
  };

  
  const handleEliminar = async (id) => {
    if (!window.confirm("¿Estás seguro que querés eliminar este clientes?"))
      return;

    try {
      await axios.delete(`http://localhost:3001/clientes/${id}`);
      setModelos(modelos.filter((modelo) => modelo.Id !== id));
    } catch {
      alert("Error al eliminar el cliente");
    }
  };

  // Renderizado de página
  return (
    <div className="container my-4">
      <h2 className="mb-4 text-center">Gestión de Clientes</h2>
      <form className="d-flex mb-3" onSubmit={handleBuscar}>
        <input
          className="form-control me-2"
          type="search"
          placeholder="Buscar por Nombre o ID..."
          value={buscador}
          onChange={handleActualizarBusqueda}
        />
        <button className="btn btn-primary" type="submit">
          🔍 Buscar
        </button>
        <button
          onClick={() => navigate("/")}
          className="btn btn-warning sm-3"
        >
          🔙 Volver al menú
        </button>
      </form>

      {error && <p className="text-danger">{error}</p>}

      <Listado
        modelos={modelos}
        onEditar={(modelo) => {
          setModeloEditar(modelo);
          setMostrarModal(true);
        }}
        onEliminar={handleEliminar}
      />

      {mostrarModal && modeloEditar && (
        <EditarModelo
          modelo={modeloEditar}
          onClose={() => setMostrarModal(false)}
          onSubmit={async (data) => {
            try {
              await axios.put(
                `http://localhost:3001/clientes/${modeloEditar.Id}`,
                data
              );
              setModelos((prev) =>
                prev.map((m) =>
                  m.Id === modeloEditar.Id ? { ...m, ...data } : m
                )
              );
              setMostrarModal(false);
            } catch {
              alert("Error al guardar los cambios");
            }
          }}
        />
      )}
    </div>
  );
}


