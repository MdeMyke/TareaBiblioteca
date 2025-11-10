import Queue from '../estructuras/Queue.js';
import Stack from '../estructuras/Stack.js';
import BST from '../estructuras/BST.js';

/**
 * Servicio de gestión de biblioteca que utiliza estructuras de datos lineales y no lineales
 * - Arrays: Para almacenar libros y usuarios (para iteración y búsquedas por múltiples criterios)
 * - Queue: Para gestionar reservas (FIFO)
 * - Stack: Para historial de operaciones (LIFO)
 * - BST (Árbol Binario de Búsqueda): Para búsqueda eficiente O(log n) por ISBN y documento
 */
class BibliotecaService {
  constructor() {
    // Arrays para almacenar libros y usuarios (mantenidos para compatibilidad y búsquedas múltiples)
    this.libros = [];
    this.usuarios = [];
    this.prestamos = []; // Array de préstamos activos
    
    // Árboles Binarios de Búsqueda (BST) para búsqueda eficiente O(log n)
    this.arbolLibrosPorISBN = new BST(); // BST indexado por ISBN
    this.arbolUsuariosPorDocumento = new BST(); // BST indexado por documento
    
    // Cola para reservas de libros
    this.reservas = new Queue();
    
    // Pila para historial de operaciones
    this.historial = new Stack();
    
    // Contador de IDs
    this.libroIdCounter = 1;
    this.usuarioIdCounter = 1;
    this.prestamoIdCounter = 1;
  }

  /**
   * Registra un nuevo libro en el sistema
   * Complejidad: O(log n) para inserción en BST + O(1) para array
   * @param {Object} datosLibro - Datos del libro (titulo, autor, isbn, etc.)
   * @returns {Object} Libro registrado
   */
  registrarLibro(datosLibro) {
    // Validar que el ISBN no exista ya (búsqueda eficiente O(log n))
    const libroExistente = this.arbolLibrosPorISBN.search(datosLibro.isbn);
    if (libroExistente) {
      throw new Error('Un libro con este ISBN ya existe en el sistema');
    }

    const libro = {
      id: this.libroIdCounter++,
      titulo: datosLibro.titulo,
      autor: datosLibro.autor,
      isbn: datosLibro.isbn,
      año: datosLibro.año,
      categoria: datosLibro.categoria,
      disponible: true,
      fechaRegistro: new Date().toISOString()
    };
    
    // Agregar al array (para compatibilidad y búsquedas por otros criterios)
    this.libros.push(libro);
    
    // Agregar al BST indexado por ISBN (para búsqueda eficiente O(log n))
    this.arbolLibrosPorISBN.insert(libro.isbn, libro);
    
    this.registrarEnHistorial('LIBRO_REGISTRADO', libro);
    return libro;
  }

  /**
   * Registra un nuevo usuario en el sistema
   * Complejidad: O(log n) para inserción en BST + O(1) para array
   * @param {Object} datosUsuario - Datos del usuario (nombre, documento, email, etc.)
   * @returns {Object} Usuario registrado
   */
  registrarUsuario(datosUsuario) {
    // Validar que el documento no exista ya (búsqueda eficiente O(log n))
    const usuarioExistente = this.arbolUsuariosPorDocumento.search(datosUsuario.documento);
    if (usuarioExistente) {
      throw new Error('Un usuario con este documento ya existe en el sistema');
    }

    const usuario = {
      id: this.usuarioIdCounter++,
      nombre: datosUsuario.nombre,
      documento: datosUsuario.documento,
      email: datosUsuario.email,
      telefono: datosUsuario.telefono,
      fechaRegistro: new Date().toISOString()
    };
    
    // Agregar al array (para compatibilidad)
    this.usuarios.push(usuario);
    
    // Agregar al BST indexado por documento (para búsqueda eficiente O(log n))
    this.arbolUsuariosPorDocumento.insert(usuario.documento, usuario);
    
    this.registrarEnHistorial('USUARIO_REGISTRADO', usuario);
    return usuario;
  }

  /**
   * Busca un libro por ISBN usando BST (búsqueda eficiente O(log n))
   * @param {string} isbn - ISBN del libro
   * @returns {Object|null} Libro encontrado o null
   */
  buscarLibroPorISBN(isbn) {
    return this.arbolLibrosPorISBN.search(isbn);
  }

  /**
   * Busca un usuario por documento usando BST (búsqueda eficiente O(log n))
   * @param {string} documento - Documento del usuario
   * @returns {Object|null} Usuario encontrado o null
   */
  buscarUsuarioPorDocumento(documento) {
    return this.arbolUsuariosPorDocumento.search(documento);
  }

  /**
   * Busca libros por diferentes criterios
   * Para ISBN usa BST (O(log n)), para otros criterios usa búsqueda lineal O(n)
   * @param {string} criterio - Criterio de búsqueda (titulo, autor, isbn, categoria)
   * @param {string} valor - Valor a buscar
   * @returns {Array} Array de libros que coinciden con la búsqueda
   */
  buscarLibros(criterio, valor) {
    if (!valor) {
      return this.libros;
    }
    
    // Para búsqueda por ISBN, usar BST (más eficiente O(log n))
    if (criterio === 'isbn') {
      const libro = this.buscarLibroPorISBN(valor);
      return libro ? [libro] : [];
    }
    
    // Para otros criterios, usar búsqueda lineal en array O(n)
    // (esto es necesario porque los arrays permiten búsquedas por múltiples campos)
    const valorLower = valor.toLowerCase();
    return this.libros.filter(libro => {
      switch (criterio) {
        case 'titulo':
          return libro.titulo.toLowerCase().includes(valorLower);
        case 'autor':
          return libro.autor.toLowerCase().includes(valorLower);
        case 'categoria':
          return libro.categoria.toLowerCase().includes(valorLower);
        default:
          return true;
      }
    });
  }

  /**
   * Busca libros por categoría usando BST con búsqueda por condición
   * Complejidad: O(n) porque debe recorrer todo el árbol
   * @param {string} categoria - Categoría a buscar
   * @returns {Array} Array de libros en la categoría
   */
  buscarLibrosPorCategoria(categoria) {
    const categoriaLower = categoria.toLowerCase();
    return this.arbolLibrosPorISBN.searchByCondition((key, data) => {
      return data.categoria && data.categoria.toLowerCase().includes(categoriaLower);
    });
  }

  /**
   * Realiza el préstamo de un libro a un usuario
   * Usa BST para búsqueda eficiente de libro y usuario
   * @param {number} libroId - ID del libro
   * @param {number} usuarioId - ID del usuario
   * @returns {Object|null} Préstamo creado o null si no es posible
   */
  prestarLibro(libroId, usuarioId) {
    // Buscar libro por ID (búsqueda lineal O(n) - se mantiene para compatibilidad)
    const libro = this.libros.find(l => l.id === libroId);
    
    // Buscar usuario por ID (búsqueda lineal O(n) - se mantiene para compatibilidad)
    const usuario = this.usuarios.find(u => u.id === usuarioId);
    
    if (!libro || !usuario) {
      return null;
    }
    
    if (!libro.disponible) {
      // Agregar a la cola de reservas
      this.reservas.enqueue({ libroId, usuarioId, fecha: new Date().toISOString() });
      this.registrarEnHistorial('RESERVA_AGREGADA', { libroId, usuarioId });
      return { tipo: 'reserva', mensaje: 'Libro no disponible, agregado a reservas' };
    }
    
    // Verificar si el usuario ya tiene préstamos activos (máximo 3)
    const prestamosActivos = this.prestamos.filter(p => p.usuarioId === usuarioId && !p.devuelto);
    if (prestamosActivos.length >= 3) {
      return { tipo: 'error', mensaje: 'Usuario ha alcanzado el límite de préstamos (3)' };
    }
    
    const prestamo = {
      id: this.prestamoIdCounter++,
      libroId: libroId,
      usuarioId: usuarioId,
      libro: libro,
      usuario: usuario,
      fechaPrestamo: new Date().toISOString(),
      fechaDevolucion: null,
      devuelto: false
    };
    
    libro.disponible = false;
    this.prestamos.push(prestamo);
    this.registrarEnHistorial('PRESTAMO_REALIZADO', prestamo);
    
    return { tipo: 'prestamo', datos: prestamo };
  }

  /**
   * Devuelve un libro prestado
   * @param {number} prestamoId - ID del préstamo
   * @returns {boolean} true si se devolvió correctamente
   */
  devolverLibro(prestamoId) {
    const prestamo = this.prestamos.find(p => p.id === prestamoId);
    
    if (!prestamo || prestamo.devuelto) {
      return false;
    }
    
    prestamo.devuelto = true;
    prestamo.fechaDevolucion = new Date().toISOString();
    prestamo.libro.disponible = true;
    
    this.registrarEnHistorial('LIBRO_DEVUELTO', prestamo);
    
    // Procesar siguiente reserva en la cola
    this.procesarSiguienteReserva(prestamo.libroId);
    
    return true;
  }

  /**
   * Procesa la siguiente reserva en la cola para un libro específico
   * @param {number} libroId - ID del libro
   */
  procesarSiguienteReserva(libroId) {
    if (this.reservas.isEmpty()) {
      return;
    }
    
    // Buscar la primera reserva para este libro
    const reservas = this.reservas.toArray();
    const reservaIndex = reservas.findIndex(r => r.libroId === libroId);
    
    if (reservaIndex !== -1) {
      // Eliminar reservas hasta encontrar la del libro
      let encontrada = null;
      const tempReservas = [];
      
      while (!this.reservas.isEmpty()) {
        const reserva = this.reservas.dequeue();
        if (reserva.libroId === libroId && !encontrada) {
          encontrada = reserva;
        } else {
          tempReservas.push(reserva);
        }
      }
      
      // Re-agregar las reservas que no se procesaron
      tempReservas.forEach(r => this.reservas.enqueue(r));
      
      if (encontrada) {
        // Intentar hacer el préstamo automáticamente
        const resultado = this.prestarLibro(encontrada.libroId, encontrada.usuarioId);
        if (resultado && resultado.tipo === 'prestamo') {
          this.registrarEnHistorial('RESERVA_PROCESADA', encontrada);
        }
      }
    }
  }

  /**
   * Obtiene todos los préstamos activos
   * @returns {Array} Array de préstamos activos
   */
  obtenerPrestamosActivos() {
    return this.prestamos.filter(p => !p.devuelto);
  }

  /**
   * Obtiene el historial de operaciones
   * @returns {Array} Array con el historial (del más reciente al más antiguo)
   */
  obtenerHistorial() {
    return this.historial.toArray();
  }

  /**
   * Obtiene las reservas pendientes
   * @returns {Array} Array con las reservas
   */
  obtenerReservas() {
    return this.reservas.toArray();
  }

  /**
   * Registra una operación en el historial (pila)
   * @param {string} tipo - Tipo de operación
   * @param {Object} datos - Datos de la operación
   */
  registrarEnHistorial(tipo, datos) {
    this.historial.push({
      tipo,
      datos,
      fecha: new Date().toISOString()
    });
  }

  /**
   * Obtiene estadísticas del sistema
   * @returns {Object} Objeto con estadísticas
   */
  obtenerEstadisticas() {
    return {
      totalLibros: this.libros.length,
      librosDisponibles: this.libros.filter(l => l.disponible).length,
      librosPrestados: this.libros.filter(l => !l.disponible).length,
      totalUsuarios: this.usuarios.length,
      prestamosActivos: this.obtenerPrestamosActivos().length,
      reservasPendientes: this.reservas.size(),
      totalOperaciones: this.historial.size(),
      // Estadísticas de árboles
      alturaArbolLibros: this.arbolLibrosPorISBN.getHeight(),
      alturaArbolUsuarios: this.arbolUsuariosPorDocumento.getHeight(),
      tamañoArbolLibros: this.arbolLibrosPorISBN.getSize(),
      tamañoArbolUsuarios: this.arbolUsuariosPorDocumento.getSize()
    };
  }

  /**
   * Obtiene la estructura de los árboles para visualización
   * @returns {Object} Estructura de los árboles
   */
  obtenerEstructuraArboles() {
    return {
      arbolLibros: this.arbolLibrosPorISBN.getStructure(),
      arbolUsuarios: this.arbolUsuariosPorDocumento.getStructure()
    };
  }

  /**
   * Reconstruye los árboles desde los arrays (útil después de cargar desde localStorage)
   */
  reconstruirArboles() {
    // Limpiar árboles existentes
    this.arbolLibrosPorISBN.clear();
    this.arbolUsuariosPorDocumento.clear();
    
    // Reconstruir árbol de libros por ISBN
    this.libros.forEach(libro => {
      this.arbolLibrosPorISBN.insert(libro.isbn, libro);
    });
    
    // Reconstruir árbol de usuarios por documento
    this.usuarios.forEach(usuario => {
      this.arbolUsuariosPorDocumento.insert(usuario.documento, usuario);
    });
  }
}

export default BibliotecaService;
