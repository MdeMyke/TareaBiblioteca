import { useState } from 'react';

function ListaPrestamos({ servicio, onActualizar }) {
  const prestamosActivos = servicio.obtenerPrestamosActivos();

  const handleDevolver = (prestamoId) => {
    const exito = servicio.devolverLibro(prestamoId);
    if (exito) {
      onActualizar();
      alert('Libro devuelto exitosamente');
    } else {
      alert('Error al devolver el libro');
    }
  };

  const formatearFecha = (fechaISO) => {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleDateString('es-ES');
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">
        Préstamos Activos ({prestamosActivos.length})
      </h2>
      
      {prestamosActivos.length === 0 ? (
        <p className="text-gray-500 text-center py-8">No hay préstamos activos</p>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead>
              <tr className="bg-gray-100">
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Libro</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Usuario</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Fecha Préstamo</th>
                <th className="px-4 py-2 text-left text-sm font-semibold text-gray-700">Acciones</th>
              </tr>
            </thead>
            <tbody>
              {prestamosActivos.map(prestamo => (
                <tr key={prestamo.id} className="border-b border-gray-200 hover:bg-gray-50">
                  <td className="px-4 py-3">
                    <p className="font-semibold text-gray-800">{prestamo.libro.titulo}</p>
                    <p className="text-sm text-gray-600">ISBN: {prestamo.libro.isbn}</p>
                  </td>
                  <td className="px-4 py-3">
                    <p className="text-gray-800">{prestamo.usuario.nombre}</p>
                    <p className="text-sm text-gray-600">Doc: {prestamo.usuario.documento}</p>
                  </td>
                  <td className="px-4 py-3 text-gray-600">
                    {formatearFecha(prestamo.fechaPrestamo)}
                  </td>
                  <td className="px-4 py-3">
                    <button
                      onClick={() => handleDevolver(prestamo.id)}
                      className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors text-sm font-semibold"
                    >
                      Devolver
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}

export default ListaPrestamos;

