import { useState } from 'react';

function BusquedaLibros({ servicio }) {
  const [criterio, setCriterio] = useState('titulo');
  const [valor, setValor] = useState('');
  const [resultados, setResultados] = useState([]);

  const handleBuscar = () => {
    const libros = servicio.buscarLibros(criterio, valor);
    setResultados(libros);
  };

  const handleLimpiar = () => {
    setValor('');
    setResultados([]);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Búsqueda de Libros</h2>
      
      <div className="flex flex-col md:flex-row gap-4 mb-6">
        <select
          value={criterio}
          onChange={(e) => setCriterio(e.target.value)}
          className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
        >
          <option value="titulo">Título</option>
          <option value="autor">Autor</option>
          <option value="isbn">ISBN</option>
          <option value="categoria">Categoría</option>
        </select>
        
        <input
          type="text"
          value={valor}
          onChange={(e) => setValor(e.target.value)}
          placeholder="Buscar..."
          className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
          onKeyPress={(e) => e.key === 'Enter' && handleBuscar()}
        />
        
        <button
          onClick={handleBuscar}
          className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
        >
          Buscar
        </button>
        
        <button
          onClick={handleLimpiar}
          className="bg-gray-300 text-gray-700 px-6 py-2 rounded-lg hover:bg-gray-400 transition-colors font-semibold"
        >
          Limpiar
        </button>
      </div>

      {/* Resultados */}
      <div>
        <h3 className="text-lg font-semibold text-gray-800 mb-3">
          Resultados: {resultados.length} libro(s) encontrado(s)
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {resultados.length === 0 ? (
            <p className="text-gray-500 col-span-full text-center py-8">
              {valor ? 'No se encontraron libros' : 'Ingrese un criterio de búsqueda'}
            </p>
          ) : (
            resultados.map(libro => (
              <div
                key={libro.id}
                className={`p-4 rounded-lg border-2 ${
                  libro.disponible
                    ? 'border-green-500 bg-green-50'
                    : 'border-red-500 bg-red-50'
                }`}
              >
                <h4 className="font-bold text-gray-800 mb-2">{libro.titulo}</h4>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-semibold">Autor:</span> {libro.autor}
                </p>
                <p className="text-sm text-gray-600 mb-1">
                  <span className="font-semibold">ISBN:</span> {libro.isbn}
                </p>
                {libro.categoria && (
                  <p className="text-sm text-gray-600 mb-2">
                    <span className="font-semibold">Categoría:</span> {libro.categoria}
                  </p>
                )}
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${
                    libro.disponible
                      ? 'bg-green-200 text-green-800'
                      : 'bg-red-200 text-red-800'
                  }`}
                >
                  {libro.disponible ? 'Disponible' : 'Prestado'}
                </span>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default BusquedaLibros;

