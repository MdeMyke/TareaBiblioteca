import VisualizacionArbol from './VisualizacionArbol';

function Dashboard({ servicio }) {
  const estadisticas = servicio.obtenerEstadisticas();
  const historial = servicio.obtenerHistorial().slice(0, 10); // Últimas 10 operaciones
  const estructuraArboles = servicio.obtenerEstructuraArboles();

  const obtenerIconoOperacion = (tipo) => {
    const iconos = {
      'LIBRO_REGISTRADO': '📖',
      'USUARIO_REGISTRADO': '👤',
      'PRESTAMO_REALIZADO': '📤',
      'LIBRO_DEVUELTO': '📥',
      'RESERVA_AGREGADA': '⏳',
      'RESERVA_PROCESADA': '✅'
    };
    return iconos[tipo] || '📋';
  };

  const formatearFecha = (fechaISO) => {
    const fecha = new Date(fechaISO);
    return fecha.toLocaleString('es-ES');
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>

      {/* Tarjetas de estadísticas */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Libros</p>
              <p className="text-3xl font-bold text-indigo-600">{estadisticas.totalLibros}</p>
            </div>
            <div className="text-4xl">📚</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Libros Disponibles</p>
              <p className="text-3xl font-bold text-green-600">{estadisticas.librosDisponibles}</p>
            </div>
            <div className="text-4xl">✅</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Préstamos Activos</p>
              <p className="text-3xl font-bold text-orange-600">{estadisticas.prestamosActivos}</p>
            </div>
            <div className="text-4xl">📤</div>
          </div>
        </div>

        <div className="bg-white rounded-lg shadow-md p-6">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-600 text-sm">Total Usuarios</p>
              <p className="text-3xl font-bold text-purple-600">{estadisticas.totalUsuarios}</p>
            </div>
            <div className="text-4xl">👥</div>
          </div>
        </div>
      </div>

      {/* Información de estructuras de datos */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Estado de Estructuras de Datos</h3>
        
        {/* Estructuras lineales */}
        <div className="mb-6">
          <h4 className="text-lg font-semibold text-gray-700 mb-3">Estructuras Lineales</h4>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="border-l-4 border-blue-500 pl-4">
              <p className="font-semibold text-gray-700">Arrays (Libros/Usuarios)</p>
              <p className="text-gray-600 text-sm">
                {estadisticas.totalLibros} libros, {estadisticas.totalUsuarios} usuarios
              </p>
              <p className="text-xs text-gray-500 mt-1">Búsqueda: O(n)</p>
            </div>
            <div className="border-l-4 border-green-500 pl-4">
              <p className="font-semibold text-gray-700">Cola (Reservas)</p>
              <p className="text-gray-600 text-sm">
                {estadisticas.reservasPendientes} reservas pendientes
              </p>
              <p className="text-xs text-gray-500 mt-1">FIFO - O(1)</p>
            </div>
            <div className="border-l-4 border-purple-500 pl-4">
              <p className="font-semibold text-gray-700">Pila (Historial)</p>
              <p className="text-gray-600 text-sm">
                {estadisticas.totalOperaciones} operaciones registradas
              </p>
              <p className="text-xs text-gray-500 mt-1">LIFO - O(1)</p>
            </div>
          </div>
        </div>

        {/* Estructuras no lineales (Árboles) */}
        <div>
          <h4 className="text-lg font-semibold text-gray-700 mb-3">Estructuras No Lineales (Árboles BST)</h4>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="border-l-4 border-orange-500 pl-4 bg-orange-50 p-3 rounded">
              <p className="font-semibold text-gray-700">BST Libros (por ISBN)</p>
              <p className="text-gray-600 text-sm">
                {estadisticas.tamañoArbolLibros || 0} nodos | Altura: {estadisticas.alturaArbolLibros || 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">Búsqueda: O(log n) promedio</p>
            </div>
            <div className="border-l-4 border-teal-500 pl-4 bg-teal-50 p-3 rounded">
              <p className="font-semibold text-gray-700">BST Usuarios (por Documento)</p>
              <p className="text-gray-600 text-sm">
                {estadisticas.tamañoArbolUsuarios || 0} nodos | Altura: {estadisticas.alturaArbolUsuarios || 0}
              </p>
              <p className="text-xs text-gray-500 mt-1">Búsqueda: O(log n) promedio</p>
            </div>
          </div>
        </div>
      </div>

      {/* Visualización de Árboles BST */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <VisualizacionArbol
          estructura={estructuraArboles.arbolLibros}
          titulo="Árbol BST - Libros (Indexado por ISBN)"
          obtenerEtiqueta={(key, data) => `ISBN: ${key}`}
        />
        <VisualizacionArbol
          estructura={estructuraArboles.arbolUsuarios}
          titulo="Árbol BST - Usuarios (Indexado por Documento)"
          obtenerEtiqueta={(key, data) => `Doc: ${key}`}
        />
      </div>

      {/* Historial reciente */}
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Historial Reciente (Pila - LIFO)</h3>
        <div className="space-y-2">
          {historial.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay operaciones registradas</p>
          ) : (
            historial.map((operacion, index) => (
              <div
                key={index}
                className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
              >
                <span className="text-2xl">{obtenerIconoOperacion(operacion.tipo)}</span>
                <div className="flex-1">
                  <p className="font-semibold text-gray-800">{operacion.tipo.replace(/_/g, ' ')}</p>
                  <p className="text-sm text-gray-600">{formatearFecha(operacion.fecha)}</p>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default Dashboard;

