import { useState } from 'react';

/**
 * Componente para visualizar la estructura de un árbol BST
 * Muestra la estructura jerárquica del árbol de manera visual
 */
function VisualizacionArbol({ estructura, titulo, obtenerEtiqueta }) {
  const [expandido, setExpandido] = useState(true);
  const [maxNivel, setMaxNivel] = useState(5);

  if (!estructura) {
    return (
      <div className="bg-white rounded-lg shadow-md p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">{titulo}</h3>
        <p className="text-gray-500 text-center py-4">El árbol está vacío</p>
      </div>
    );
  }

  const contarNodos = (nodo) => {
    if (!nodo) return 0;
    return 1 + contarNodos(nodo.left) + contarNodos(nodo.right);
  };

  const totalNodos = contarNodos(estructura);

  const renderizarNodo = (nodo, nivel = 0, posicion = 'root', padreKey = null) => {
    if (!nodo || nivel > maxNivel) return null;

    const etiqueta = obtenerEtiqueta ? obtenerEtiqueta(nodo.key, nodo.data) : nodo.key;
    const tieneHijos = (nodo.left || nodo.right) && nivel < maxNivel;
    const esHoja = !nodo.left && !nodo.right;

    return (
      <div
        key={`${nodo.key}-${nivel}-${posicion}`}
        className="flex flex-col items-center"
        style={{ minWidth: nivel === 0 ? '100%' : 'auto' }}
      >
        {/* Nodo */}
        <div
          className={`px-3 py-2 rounded-lg border-2 font-semibold text-xs transition-all ${
            esHoja
              ? 'bg-green-100 border-green-400 text-green-800'
              : tieneHijos
              ? 'bg-indigo-100 border-indigo-400 text-indigo-800'
              : 'bg-gray-100 border-gray-300 text-gray-700'
          } ${nivel === 0 ? 'mb-4' : 'mb-2'}`}
          title={`Altura: ${nodo.height || 0}`}
        >
          <div className="text-center">
            <div className="font-bold">{etiqueta}</div>
            {nodo.height && (
              <div className="text-xs opacity-70 mt-1">h:{nodo.height}</div>
            )}
          </div>
        </div>

        {/* Conexiones y hijos */}
        {tieneHijos && (
          <div className="flex gap-4 mt-2 relative">
            {/* Línea horizontal superior */}
            {nivel > 0 && (
              <div className="absolute top-0 left-1/2 w-full h-0.5 bg-gray-300 transform -translate-x-1/2 -translate-y-2" />
            )}

            {/* Hijo izquierdo */}
            {nodo.left && (
              <div className="relative">
                {/* Línea vertical */}
                <div className="absolute top-0 left-1/2 w-0.5 h-4 bg-gray-300 transform -translate-x-1/2" />
                {/* Línea horizontal a izquierda */}
                {nodo.right && (
                  <div className="absolute top-4 left-0 w-1/2 h-0.5 bg-gray-300" />
                )}
                <div className="pt-4">
                  {renderizarNodo(nodo.left, nivel + 1, 'left', nodo.key)}
                </div>
              </div>
            )}

            {/* Espaciador si solo hay un hijo */}
            {(!nodo.left || !nodo.right) && <div className="w-16" />}

            {/* Hijo derecho */}
            {nodo.right && (
              <div className="relative">
                {/* Línea vertical */}
                <div className="absolute top-0 left-1/2 w-0.5 h-4 bg-gray-300 transform -translate-x-1/2" />
                {/* Línea horizontal a derecha */}
                {nodo.left && (
                  <div className="absolute top-4 right-0 w-1/2 h-0.5 bg-gray-300" />
                )}
                <div className="pt-4">
                  {renderizarNodo(nodo.right, nivel + 1, 'right', nodo.key)}
                </div>
              </div>
            )}
          </div>
        )}

        {/* Indicador de truncamiento */}
        {nivel === maxNivel && (nodo.left || nodo.right) && (
          <div className="text-xs text-gray-400 mt-2">...</div>
        )}
      </div>
    );
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <div className="flex items-center justify-between mb-4">
        <h3 className="text-xl font-bold text-gray-800">{titulo}</h3>
        <div className="flex gap-2">
          <button
            onClick={() => setExpandido(!expandido)}
            className="px-3 py-1 bg-gray-200 text-gray-700 rounded-lg hover:bg-gray-300 text-sm"
          >
            {expandido ? 'Colapsar' : 'Expandir'}
          </button>
        </div>
      </div>

      {expandido && (
        <div className="overflow-x-auto bg-gradient-to-br from-gray-50 to-gray-100 rounded-lg p-6">
          <div className="flex justify-center min-w-max">
            {renderizarNodo(estructura)}
          </div>
        </div>
      )}

      <div className="mt-4 space-y-2 text-sm text-gray-600 bg-gray-50 p-3 rounded-lg">
        <div className="grid grid-cols-2 gap-4">
          <div>
            <p><strong>Altura del árbol:</strong> {estructura.height || 0}</p>
            <p className="mt-1"><strong>Total de nodos:</strong> {totalNodos}</p>
          </div>
          <div>
            <p><strong>Búsqueda:</strong> O(log n) promedio</p>
            <p className="mt-1"><strong>Peor caso:</strong> O(n) si está desbalanceado</p>
          </div>
        </div>
        <div className="mt-2 pt-2 border-t border-gray-200">
          <p className="text-xs text-gray-500">
            <strong>Leyenda:</strong>{' '}
            <span className="inline-block px-2 py-1 bg-indigo-100 text-indigo-800 rounded text-xs mr-2">
              Nodo interno
            </span>
            <span className="inline-block px-2 py-1 bg-green-100 text-green-800 rounded text-xs">
              Hoja
            </span>
          </p>
        </div>
      </div>
    </div>
  );
}

export default VisualizacionArbol;
