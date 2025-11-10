/**
 * Implementación de una Pila (Stack) - Estructura de datos lineal LIFO
 * Utilizada para almacenar el historial de operaciones (préstamos/devoluciones)
 */
class Stack {
  constructor() {
    this.items = []; // Array que almacena los elementos de la pila
  }

  /**
   * Agrega un elemento al tope de la pila (push)
   * @param {*} elemento - Elemento a agregar
   */
  push(elemento) {
    this.items.push(elemento);
  }

  /**
   * Elimina y retorna el elemento del tope de la pila (pop)
   * @returns {*} Elemento del tope o null si está vacía
   */
  pop() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.pop();
  }

  /**
   * Retorna el elemento del tope sin eliminarlo
   * @returns {*} Elemento del tope o null si está vacía
   */
  peek() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[this.items.length - 1];
  }

  /**
   * Verifica si la pila está vacía
   * @returns {boolean} true si está vacía, false en caso contrario
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Retorna el tamaño de la pila
   * @returns {number} Número de elementos en la pila
   */
  size() {
    return this.items.length;
  }

  /**
   * Retorna todos los elementos de la pila
   * @returns {Array} Array con todos los elementos
   */
  toArray() {
    return [...this.items].reverse(); // Reverse para mostrar del más reciente al más antiguo
  }

  /**
   * Limpia la pila
   */
  clear() {
    this.items = [];
  }
}

export default Stack;

