/**
 * Nodo para Árbol Binario de Búsqueda (BST)
 * Cada nodo contiene un valor (data) y referencias a sus hijos izquierdo y derecho
 */
class BSTNode {
  constructor(key, data) {
    this.key = key;        // Clave para ordenar (ISBN, documento, etc.)
    this.data = data;      // Datos almacenados (libro, usuario, etc.)
    this.left = null;      // Referencia al hijo izquierdo
    this.right = null;     // Referencia al hijo derecho
    this.height = 1;       // Altura del nodo (útil para árboles balanceados)
  }
}

export default BSTNode;

