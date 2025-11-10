import { useState, useEffect } from 'react';
import BibliotecaService from './servicios/BibliotecaService';
import Dashboard from './componentes/Dashboard';
import LibroForm from './componentes/LibroForm';
import UsuarioForm from './componentes/UsuarioForm';
import BusquedaLibros from './componentes/BusquedaLibros';
import PrestamoLibro from './componentes/PrestamoLibro';
import ListaPrestamos from './componentes/ListaPrestamos';

function App() {
  const [servicio, setServicio] = useState(new BibliotecaService());
  const [vistaActual, setVistaActual] = useState('dashboard');
  const [actualizar, setActualizar] = useState(0);

  // Cargar datos del localStorage al iniciar
  useEffect(() => {
    const datosGuardados = localStorage.getItem('bibliotecaData');
    if (datosGuardados) {
      try {
        const datos = JSON.parse(datosGuardados);
        const nuevoServicio = new BibliotecaService();
        // Restaurar datos
        nuevoServicio.libros = datos.libros || [];
        nuevoServicio.usuarios = datos.usuarios || [];
        nuevoServicio.libroIdCounter = datos.libroIdCounter || nuevoServicio.libros.length + 1;
        nuevoServicio.usuarioIdCounter = datos.usuarioIdCounter || nuevoServicio.usuarios.length + 1;
        nuevoServicio.prestamoIdCounter = datos.prestamoIdCounter || 1;
        
        // Restaurar préstamos y reconstruir referencias
        if (datos.prestamos && Array.isArray(datos.prestamos)) {
          nuevoServicio.prestamos = datos.prestamos.map(prestamo => {
            // Reconstruir referencias a libro y usuario
            const libro = nuevoServicio.libros.find(l => l.id === prestamo.libroId);
            const usuario = nuevoServicio.usuarios.find(u => u.id === prestamo.usuarioId);
            return {
              ...prestamo,
              libro: libro || prestamo.libro,
              usuario: usuario || prestamo.usuario
            };
          });
        }
        
        // Restaurar reservas (cola)
        if (datos.reservas && Array.isArray(datos.reservas)) {
          datos.reservas.forEach(reserva => {
            nuevoServicio.reservas.enqueue(reserva);
          });
        }
        
        // Restaurar historial (pila) - necesita ser en orden inverso porque es una pila
        if (datos.historial && Array.isArray(datos.historial)) {
          // El historial se guarda ya en orden inverso, así que lo agregamos en orden normal
          datos.historial.reverse().forEach(operacion => {
            nuevoServicio.historial.push(operacion);
          });
        }
        
        // Reconstruir árboles BST desde los arrays
        nuevoServicio.reconstruirArboles();
        
        setServicio(nuevoServicio);
      } catch (error) {
        console.error('Error al cargar datos:', error);
      }
    }
  }, []);

  // Guardar datos en localStorage cuando cambien
  useEffect(() => {
    try {
      // Guardar historial en orden normal (la pila lo invertirá al restaurar)
      const historialArray = servicio.historial.toArray();
      // toArray ya invierte, así que lo invertimos de nuevo para guardar en orden original
      historialArray.reverse();
      
      const datos = {
        libros: servicio.libros,
        usuarios: servicio.usuarios,
        prestamos: servicio.prestamos.map(p => ({
          id: p.id,
          libroId: p.libroId,
          usuarioId: p.usuarioId,
          fechaPrestamo: p.fechaPrestamo,
          fechaDevolucion: p.fechaDevolucion,
          devuelto: p.devuelto,
          libro: p.libro, // Guardar también el objeto completo para referencia
          usuario: p.usuario
        })),
        libroIdCounter: servicio.libroIdCounter,
        usuarioIdCounter: servicio.usuarioIdCounter,
        prestamoIdCounter: servicio.prestamoIdCounter,
        reservas: servicio.reservas.toArray(),
        historial: historialArray
      };
      localStorage.setItem('bibliotecaData', JSON.stringify(datos));
    } catch (error) {
      console.error('Error al guardar datos:', error);
    }
  }, [actualizar, servicio]);

  const forzarActualizacion = () => {
    setActualizar(prev => prev + 1);
  };

  const navegar = (vista) => {
    setVistaActual(vista);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50">
      {/* Header */}
      <header className="bg-white shadow-md">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-2">
              📚 Sistema de Gestión de Biblioteca
            </h1>
            <nav className="flex gap-2">
              <button
                onClick={() => navegar('dashboard')}
                className={`px-4 py-2 rounded-lg transition-colors ${
                  vistaActual === 'dashboard'
                    ? 'bg-indigo-600 text-white'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                Dashboard
              </button>
            </nav>
          </div>
        </div>
      </header>

      {/* Navegación principal */}
      <nav className="bg-indigo-600 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-wrap gap-2 py-3">
            <button
              onClick={() => navegar('libros')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                vistaActual === 'libros'
                  ? 'bg-white text-indigo-600'
                  : 'hover:bg-indigo-700'
              }`}
            >
              📖 Libros
            </button>
            <button
              onClick={() => navegar('usuarios')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                vistaActual === 'usuarios'
                  ? 'bg-white text-indigo-600'
                  : 'hover:bg-indigo-700'
              }`}
            >
              👥 Usuarios
            </button>
            <button
              onClick={() => navegar('prestamos')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                vistaActual === 'prestamos'
                  ? 'bg-white text-indigo-600'
                  : 'hover:bg-indigo-700'
              }`}
            >
              🔄 Préstamos
            </button>
            <button
              onClick={() => navegar('busqueda')}
              className={`px-4 py-2 rounded-lg transition-colors ${
                vistaActual === 'busqueda'
                  ? 'bg-white text-indigo-600'
                  : 'hover:bg-indigo-700'
              }`}
            >
              🔍 Búsqueda
            </button>
          </div>
        </div>
      </nav>

      {/* Contenido principal */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {vistaActual === 'dashboard' && (
          <Dashboard servicio={servicio} />
        )}
        {vistaActual === 'libros' && (
          <div className="space-y-6">
            <LibroForm servicio={servicio} onActualizar={forzarActualizacion} />
            <BusquedaLibros servicio={servicio} />
          </div>
        )}
        {vistaActual === 'usuarios' && (
          <UsuarioForm servicio={servicio} onActualizar={forzarActualizacion} />
        )}
        {vistaActual === 'prestamos' && (
          <div className="space-y-6">
            <PrestamoLibro servicio={servicio} onActualizar={forzarActualizacion} />
            <ListaPrestamos servicio={servicio} onActualizar={forzarActualizacion} />
          </div>
        )}
        {vistaActual === 'busqueda' && (
          <BusquedaLibros servicio={servicio} />
        )}
      </main>
    </div>
  );
}

export default App;
