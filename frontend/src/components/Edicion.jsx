// Este componente lo hice para el botón de editar, pero no es parte del parcial, faltaría el back


import React, { useEffect } from "react";
import { useForm } from "react-hook-form";


export default function Edicion({ modelo, onClose, onSubmit }) {
  const { register, handleSubmit, reset } = useForm({
    defaultValues: modelo,
  });

  
  useEffect(() => {
    reset(modelo);
  }, [modelo, reset]);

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
              <h5 className="modal-title">Editar Cliente</h5>
              <button
                type="button"
                className="btn-close"
                onClick={onClose}
              ></button>
            </div>
            <div className="modal-body">
              <div className="mb-3">
                <label className="form-label">Dni</label>
                <input
                  className="form-control"
                  {...register("Dni", { required: true })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Nombre</label>
                <input
                  className="form-control"
                  {...register("NombreCompleto", { required: true })}
                />
              </div>
              <div className="mb-3">
                <label className="form-label">Calificación</label>
                <input
              
                  className="form-control"
                  {...register("Calificacion", { required: true })}
                />
              </div>
            </div>
            <div className="mb-3">
                <label className="form-label">Frecuente</label>
                <input
              
                  className="form-control"
                  {...register("Frecuente", { required: true })}
                />
            </div>
        
            <div className="modal-footer">
              <button type="submit" className="btn btn-success">
                Guardar
              </button>
              <button
                type="button"
                className="btn btn-danger"
                onClick={onClose}
              >
                Cancelar
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
