import { useState } from 'react';

function PrestamoLibro({ servicio, onActualizar }) {
  const [libroId, setLibroId] = useState('');
  const [usuarioId, setUsuarioId] = useState('');
  const [mensaje, setMensaje] = useState('');

  const librosDisponibles = servicio.libros.filter(l => l.disponible);
  const usuarios = servicio.usuarios;

  const handlePrestar = () => {
    if (!libroId || !usuarioId) {
      setMensaje('Por favor seleccione un libro y un usuario');
      return;
    }

    const resultado = servicio.prestarLibro(parseInt(libroId), parseInt(usuarioId));
    
    if (resultado === null) {
      setMensaje('Error: Libro o usuario no encontrado');
    } else if (resultado.tipo === 'error') {
      setMensaje(resultado.mensaje);
    } else if (resultado.tipo === 'reserva') {
      setMensaje(resultado.mensaje);
    } else if (resultado.tipo === 'prestamo') {
      setMensaje('Préstamo realizado exitosamente');
      setLibroId('');
      setUsuarioId('');
      onActualizar();
    }
    
    setTimeout(() => setMensaje(''), 5000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Realizar Préstamo</h2>
      
      <div className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Seleccionar Libro
          </label>
          <select
            value={libroId}
            onChange={(e) => setLibroId(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">-- Seleccione un libro --</option>
            {librosDisponibles.map(libro => (
              <option key={libro.id} value={libro.id}>
                {libro.titulo} - {libro.autor} (ISBN: {libro.isbn})
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Seleccionar Usuario
          </label>
          <select
            value={usuarioId}
            onChange={(e) => setUsuarioId(e.target.value)}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          >
            <option value="">-- Seleccione un usuario --</option>
            {usuarios.map(usuario => (
              <option key={usuario.id} value={usuario.id}>
                {usuario.nombre} (Doc: {usuario.documento})
              </option>
            ))}
          </select>
        </div>

        {mensaje && (
          <div className={`p-3 rounded-lg ${
            mensaje.includes('exitosamente') 
              ? 'bg-green-100 text-green-800' 
              : mensaje.includes('reserva')
              ? 'bg-yellow-100 text-yellow-800'
              : 'bg-red-100 text-red-800'
          }`}>
            {mensaje}
          </div>
        )}

        <button
          onClick={handlePrestar}
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
        >
          Realizar Préstamo
        </button>
      </div>

      {/* Reservas pendientes (Cola) */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Reservas Pendientes (Cola - FIFO)
        </h3>
        <div className="space-y-2 max-h-40 overflow-y-auto">
          {servicio.obtenerReservas().length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay reservas pendientes</p>
          ) : (
            servicio.obtenerReservas().map((reserva, index) => {
              const libro = servicio.libros.find(l => l.id === reserva.libroId);
              const usuario = servicio.usuarios.find(u => u.id === reserva.usuarioId);
              return (
                <div key={index} className="p-3 bg-yellow-50 border border-yellow-200 rounded-lg">
                  <p className="text-sm font-semibold text-gray-800">
                    Posición {index + 1} en cola
                  </p>
                  <p className="text-sm text-gray-600">
                    Libro: {libro?.titulo} | Usuario: {usuario?.nombre}
                  </p>
                </div>
              );
            })
          )}
        </div>
      </div>
    </div>
  );
}

export default PrestamoLibro;

