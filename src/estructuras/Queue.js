/**
 * Implementación de una Cola (Queue) - Estructura de datos lineal FIFO
 * Utilizada para gestionar las reservas de libros en orden de llegada
 */
class Queue {
  constructor() {
    this.items = []; // Array que almacena los elementos de la cola
  }

  /**
   * Agrega un elemento al final de la cola (enqueue)
   * @param {*} elemento - Elemento a agregar
   */
  enqueue(elemento) {
    this.items.push(elemento);
  }

  /**
   * Elimina y retorna el primer elemento de la cola (dequeue)
   * @returns {*} Primer elemento de la cola o null si está vacía
   */
  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items.shift();
  }

  /**
   * Retorna el primer elemento sin eliminarlo
   * @returns {*} Primer elemento o null si está vacía
   */
  front() {
    if (this.isEmpty()) {
      return null;
    }
    return this.items[0];
  }

  /**
   * Verifica si la cola está vacía
   * @returns {boolean} true si está vacía, false en caso contrario
   */
  isEmpty() {
    return this.items.length === 0;
  }

  /**
   * Retorna el tamaño de la cola
   * @returns {number} Número de elementos en la cola
   */
  size() {
    return this.items.length;
  }

  /**
   * Retorna todos los elementos de la cola
   * @returns {Array} Array con todos los elementos
   */
  toArray() {
    return [...this.items];
  }

  /**
   * Limpia la cola
   */
  clear() {
    this.items = [];
  }
}

export default Queue;

