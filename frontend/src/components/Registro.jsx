import React from "react";
import { useForm } from "react-hook-form";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Registro() {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm();
  const navigate = useNavigate();

  const onSubmit = async (data) => {
    try {
      await axios.post("http://localhost:3001/clientes", data);
      alert("Cliente registrado correctamente.");
      navigate("/consulta");
    } catch (error) {
      console.error("Error al registrar:", error);
      alert("Hubo un error al intentar registrar el cliente.");
    }
  };

  return (
    <div
      className="modal show d-block"
      tabIndex="-1"
      role="dialog"
      style={{ background: "#00000080" }}
    >
      <div className="modal-dialog" role="document">
        <div className="modal-content">
          <form onSubmit={handleSubmit(onSubmit)}>
            <div className="modal-header">
              <h5 className="modal-title">Agregar Nuevo Cliente</h5>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Dni</label>
                <input
                  type="number"
                  className="form-control"
                  {...register("Dni", {
                    required: "El DNI del ingresante es necesario",
                    valueAsNumber: true,
                    min: { value: 1, message: "Debe ser un número válido" },
                  })}
                />
                {errors.Dni && (
                  <span className="text-danger">{errors.Dni.message}</span>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Calificación</label>
                <select
                  className="form-select"
                  {...register("Calificacion", {
                    required: "Debe seleccionar una calificación",
                    validate: (v) =>
                      ["MALO", "REGULAR", "BUENO"].includes(v) ||
                      "Valor no válido",
                  })}
                >
                  <option value="">-- Seleccioná una opción --</option>
                  <option value="MALO">MALO</option>
                  <option value="REGULAR">REGULAR</option>
                  <option value="BUENO">BUENO</option>
                </select>
                {errors.Calificacion && (
                  <span className="text-danger">
                    {errors.Calificacion.message}
                  </span>
                )}
              </div>

              <div className="mb-3">
                <label className="form-label">Nombre Completo</label>
                <input
                  type="text"
                  className="form-control"
                  {...register("NombreCompleto", {
                    required: "Nombre es necesario",
                    maxLength: {
                      value: 200,
                      message: "Máximo 200 caracteres",
                    },
                  })}
                />
                {errors.NombreCompleto && (
                  <span className="text-danger">
                    {errors.NombreCompleto.message}
                  </span>
                )}
              </div>

              <div className="mb-4 p-3 border rounded bg-light">
                <div className="form-check form-switch">
                  <input
                    type="checkbox"
                    className="form-check-input fs-4"
                    id="frecuenteCheck"
                    {...register("Frecuente", {
                      validate: (v) => v === true || "Debe marcar si es frecuente",
                    })}
                  />
                  <label
                    className="form-check-label fw-bold ms-2 fs-5"
                    htmlFor="frecuenteCheck"
                  >
                    ¿Es cliente frecuente?
                  </label>
                </div>
                {errors.Frecuente && (
                  <span className="text-danger ms-2">
                    {errors.Frecuente.message}
                  </span>
                )}
              </div>
            </div>

            <div className="modal-footer">
              <button type="submit" className="btn btn-success">
                ✅ Crear
              </button>
              <button
                type="button"
                className="btn btn-secondary"
                onClick={() => reset()}
              >
                🔄 Limpiar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={() => navigate("/")}
              >
                ❌ Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}

