import BSTNode from './BSTNode.js';

/**
 * Implementación de Árbol Binario de Búsqueda (BST)
 * Estructura de datos no lineal que permite búsqueda eficiente O(log n)
 * 
 * Características:
 * - Para cada nodo, todos los valores en el subárbol izquierdo son menores
 * - Todos los valores en el subárbol derecho son mayores
 * - Permite búsqueda, inserción y eliminación eficientes
 */
class BST {
  constructor(compareFunction = null) {
    this.root = null;
    this.size = 0;
    // Función personalizada para comparar claves (por defecto usa comparación numérica/alfabética)
    this.compare = compareFunction || ((a, b) => {
      if (a < b) return -1;
      if (a > b) return 1;
      return 0;
    });
  }

  /**
   * Inserta un nuevo nodo en el árbol
   * Complejidad temporal: O(log n) en promedio, O(n) en el peor caso (árbol desbalanceado)
   * @param {*} key - Clave del nodo (ISBN, documento, etc.)
   * @param {*} data - Datos a almacenar (libro, usuario, etc.)
   * @returns {BSTNode} Nodo insertado
   */
  insert(key, data) {
    this.root = this._insertRecursive(this.root, key, data);
    this.size++;
    return this.root;
  }

  /**
   * Método auxiliar recursivo para insertar
   * @param {BSTNode} node - Nodo actual
   * @param {*} key - Clave a insertar
   * @param {*} data - Datos a insertar
   * @returns {BSTNode} Nodo raíz del subárbol
   */
  _insertRecursive(node, key, data) {
    // Caso base: crear nuevo nodo
    if (node === null) {
      return new BSTNode(key, data);
    }

    // Comparar y decidir hacia dónde insertar
    const comparison = this.compare(key, node.key);
    
    if (comparison < 0) {
      // Insertar en el subárbol izquierdo
      node.left = this._insertRecursive(node.left, key, data);
    } else if (comparison > 0) {
      // Insertar en el subárbol derecho
      node.right = this._insertRecursive(node.right, key, data);
    } else {
      // Clave duplicada: actualizar datos
      node.data = data;
      this.size--; // No incrementar tamaño porque es actualización
    }

    // Actualizar altura del nodo
    node.height = 1 + Math.max(
      this._getHeight(node.left),
      this._getHeight(node.right)
    );

    return node;
  }

  /**
   * Busca un nodo por su clave
   * Complejidad temporal: O(log n) en promedio, O(n) en el peor caso
   * @param {*} key - Clave a buscar
   * @returns {*} Datos del nodo encontrado o null si no existe
   */
  search(key) {
    const node = this._searchRecursive(this.root, key);
    return node ? node.data : null;
  }

  /**
   * Método auxiliar recursivo para buscar
   * @param {BSTNode} node - Nodo actual
   * @param {*} key - Clave a buscar
   * @returns {BSTNode} Nodo encontrado o null
   */
  _searchRecursive(node, key) {
    // Caso base: nodo no encontrado
    if (node === null) {
      return null;
    }

    const comparison = this.compare(key, node.key);

    if (comparison === 0) {
      // Nodo encontrado
      return node;
    } else if (comparison < 0) {
      // Buscar en el subárbol izquierdo
      return this._searchRecursive(node.left, key);
    } else {
      // Buscar en el subárbol derecho
      return this._searchRecursive(node.right, key);
    }
  }

  /**
   * Elimina un nodo del árbol
   * Complejidad temporal: O(log n) en promedio, O(n) en el peor caso
   * @param {*} key - Clave del nodo a eliminar
   * @returns {boolean} true si se eliminó, false si no se encontró
   */
  delete(key) {
    const initialSize = this.size;
    this.root = this._deleteRecursive(this.root, key);
    return this.size < initialSize;
  }

  /**
   * Método auxiliar recursivo para eliminar
   * @param {BSTNode} node - Nodo actual
   * @param {*} key - Clave a eliminar
   * @returns {BSTNode} Nodo raíz del subárbol
   */
  _deleteRecursive(node, key) {
    // Caso base: nodo no encontrado
    if (node === null) {
      return null;
    }

    const comparison = this.compare(key, node.key);

    if (comparison < 0) {
      // Eliminar del subárbol izquierdo
      node.left = this._deleteRecursive(node.left, key);
    } else if (comparison > 0) {
      // Eliminar del subárbol derecho
      node.right = this._deleteRecursive(node.right, key);
    } else {
      // Nodo a eliminar encontrado
      this.size--;

      // Caso 1: Nodo sin hijos
      if (node.left === null && node.right === null) {
        return null;
      }

      // Caso 2: Nodo con un solo hijo
      if (node.left === null) {
        return node.right;
      }
      if (node.right === null) {
        return node.left;
      }

      // Caso 3: Nodo con dos hijos
      // Encontrar el sucesor inorden (menor valor del subárbol derecho)
      const successor = this._findMin(node.right);
      node.key = successor.key;
      node.data = successor.data;
      node.right = this._deleteRecursive(node.right, successor.key);
    }

    // Actualizar altura
    node.height = 1 + Math.max(
      this._getHeight(node.left),
      this._getHeight(node.right)
    );

    return node;
  }

  /**
   * Encuentra el nodo con el valor mínimo
   * @param {BSTNode} node - Nodo raíz del subárbol
   * @returns {BSTNode} Nodo con valor mínimo
   */
  _findMin(node) {
    while (node.left !== null) {
      node = node.left;
    }
    return node;
  }

  /**
   * Obtiene la altura de un nodo
   * @param {BSTNode} node - Nodo
   * @returns {number} Altura del nodo (0 si es null)
   */
  _getHeight(node) {
    return node === null ? 0 : node.height;
  }

  /**
   * Recorre el árbol en orden (in-order traversal)
   * Complejidad temporal: O(n)
   * @returns {Array} Array con todos los datos en orden
   */
  inOrder() {
    const result = [];
    this._inOrderRecursive(this.root, result);
    return result;
  }

  /**
   * Método auxiliar para recorrido in-order
   * @param {BSTNode} node - Nodo actual
   * @param {Array} result - Array para almacenar resultados
   */
  _inOrderRecursive(node, result) {
    if (node !== null) {
      this._inOrderRecursive(node.left, result);
      result.push(node.data);
      this._inOrderRecursive(node.right, result);
    }
  }

  /**
   * Recorre el árbol en pre-orden (pre-order traversal)
   * @returns {Array} Array con todos los datos
   */
  preOrder() {
    const result = [];
    this._preOrderRecursive(this.root, result);
    return result;
  }

  /**
   * Método auxiliar para recorrido pre-order
   * @param {BSTNode} node - Nodo actual
   * @param {Array} result - Array para almacenar resultados
   */
  _preOrderRecursive(node, result) {
    if (node !== null) {
      result.push(node.data);
      this._preOrderRecursive(node.left, result);
      this._preOrderRecursive(node.right, result);
    }
  }

  /**
   * Recorre el árbol en post-orden (post-order traversal)
   * @returns {Array} Array con todos los datos
   */
  postOrder() {
    const result = [];
    this._postOrderRecursive(this.root, result);
    return result;
  }

  /**
   * Método auxiliar para recorrido post-order
   * @param {BSTNode} node - Nodo actual
   * @param {Array} result - Array para almacenar resultados
   */
  _postOrderRecursive(node, result) {
    if (node !== null) {
      this._postOrderRecursive(node.left, result);
      this._postOrderRecursive(node.right, result);
      result.push(node.data);
    }
  }

  /**
   * Verifica si el árbol está vacío
   * @returns {boolean} true si está vacío
   */
  isEmpty() {
    return this.root === null;
  }

  /**
   * Obtiene el tamaño del árbol
   * @returns {number} Número de nodos
   */
  getSize() {
    return this.size;
  }

  /**
   * Obtiene la altura del árbol
   * @returns {number} Altura del árbol
   */
  getHeight() {
    return this._getHeight(this.root);
  }

  /**
   * Busca todos los nodos que cumplen una condición
   * @param {Function} predicate - Función que recibe (key, data) y retorna boolean
   * @returns {Array} Array con los datos que cumplen la condición
   */
  searchByCondition(predicate) {
    const result = [];
    this._searchByConditionRecursive(this.root, predicate, result);
    return result;
  }

  /**
   * Método auxiliar para búsqueda por condición
   * @param {BSTNode} node - Nodo actual
   * @param {Function} predicate - Función de condición
   * @param {Array} result - Array para resultados
   */
  _searchByConditionRecursive(node, predicate, result) {
    if (node !== null) {
      this._searchByConditionRecursive(node.left, predicate, result);
      if (predicate(node.key, node.data)) {
        result.push(node.data);
      }
      this._searchByConditionRecursive(node.right, predicate, result);
    }
  }

  /**
   * Convierte el árbol a un array
   * @returns {Array} Array con todos los datos en orden
   */
  toArray() {
    return this.inOrder();
  }

  /**
   * Limpia el árbol
   */
  clear() {
    this.root = null;
    this.size = 0;
  }

  /**
   * Construye el árbol a partir de un array de datos
   * @param {Array} dataArray - Array de objetos con key y data
   */
  buildFromArray(dataArray) {
    this.clear();
    // Insertar en orden aleatorio para mejorar el balance (en producción se usaría balanceo)
    dataArray.forEach(({ key, data }) => {
      this.insert(key, data);
    });
  }

  /**
   * Obtiene la estructura del árbol para visualización
   * @returns {Object} Estructura del árbol
   */
  getStructure() {
    return this._getStructureRecursive(this.root);
  }

  /**
   * Método auxiliar para obtener estructura
   * @param {BSTNode} node - Nodo actual
   * @returns {Object} Estructura del nodo
   */
  _getStructureRecursive(node) {
    if (node === null) {
      return null;
    }

    return {
      key: node.key,
      data: node.data,
      left: this._getStructureRecursive(node.left),
      right: this._getStructureRecursive(node.right),
      height: node.height
    };
  }
}

export default BST;

