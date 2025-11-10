# Sistema de Gestión de Biblioteca

Sistema de gestión de biblioteca desarrollado con React que utiliza estructuras de datos lineales y no lineales para optimizar el manejo de información.

## 📚 Descripción

Este proyecto implementa un sistema completo de gestión de biblioteca utilizando:

### Estructuras de Datos Lineales:
- **Arrays**: Para almacenar libros y usuarios
- **Cola (Queue)**: Para gestionar reservas de libros (FIFO)
- **Pila (Stack)**: Para historial de operaciones (LIFO)

### Estructuras de Datos No Lineales:
- **Árbol Binario de Búsqueda (BST)**: Para búsqueda eficiente de libros por ISBN y usuarios por documento

## 🚀 Características

### Estructuras de Datos Implementadas

#### 1. Queue (Cola) - `src/estructuras/Queue.js`
- **Operaciones**: `enqueue()`, `dequeue()`, `front()`, `isEmpty()`, `size()`, `toArray()`
- **Complejidad**: O(1) para inserción y eliminación
- **Uso**: Gestionar reservas de libros en orden FIFO

#### 2. Stack (Pila) - `src/estructuras/Stack.js`
- **Operaciones**: `push()`, `pop()`, `peek()`, `isEmpty()`, `size()`, `toArray()`
- **Complejidad**: O(1) para inserción y eliminación
- **Uso**: Almacenar historial de operaciones en orden LIFO

#### 3. BST (Binary Search Tree) - `src/estructuras/BST.js`
- **Operaciones**: `insert()`, `search()`, `delete()`, `inOrder()`, `preOrder()`, `postOrder()`
- **Complejidad**: 
  - Búsqueda: O(log n) promedio, O(n) peor caso
  - Inserción: O(log n) promedio, O(n) peor caso
  - Eliminación: O(log n) promedio, O(n) peor caso
- **Uso**: 
  - BST de libros indexado por ISBN para búsqueda eficiente
  - BST de usuarios indexado por documento para búsqueda eficiente

#### 4. Arrays (JavaScript nativo)
- **Uso**: Almacenamiento principal de libros, usuarios y préstamos
- **Complejidad**: O(n) para búsqueda, O(1) para inserción al final

### Funcionalidades

- ✅ Registro de libros con validación de ISBN único
- ✅ Registro de usuarios con validación de documento único
- ✅ Búsqueda eficiente de libros por ISBN usando BST (O(log n))
- ✅ Búsqueda de libros por título, autor, categoría (búsqueda lineal O(n))
- ✅ Búsqueda eficiente de usuarios por documento usando BST (O(log n))
- ✅ Préstamo de libros (con límite de 3 por usuario)
- ✅ Devolución de libros
- ✅ Sistema de reservas (Cola FIFO)
- ✅ Historial de operaciones (Pila LIFO)
- ✅ Dashboard con estadísticas y visualización de árboles
- ✅ Persistencia de datos en localStorage
- ✅ Visualización gráfica de estructuras de árboles BST

## 🛠️ Tecnologías Utilizadas

- React 19.1.1
- Tailwind CSS v4
- Vite 7.1.7
- JavaScript (ES6+)

## 📦 Instalación

1. Clonar el repositorio o descargar los archivos
2. Instalar dependencias:
```bash
npm install
```

3. Ejecutar el servidor de desarrollo:
```bash
npm run dev
```

4. Abrir el navegador en `http://localhost:5173`

## 📁 Estructura del Proyecto

```
src/
├── estructuras/          # Estructuras de datos
│   ├── Queue.js         # Implementación de Cola (FIFO)
│   ├── Stack.js         # Implementación de Pila (LIFO)
│   ├── BSTNode.js       # Nodo para Árbol Binario
│   └── BST.js           # Implementación de BST
├── servicios/            # Lógica de negocio
│   └── BibliotecaService.js
├── componentes/          # Componentes React
│   ├── Dashboard.jsx
│   ├── LibroForm.jsx
│   ├── UsuarioForm.jsx
│   ├── BusquedaLibros.jsx
│   ├── PrestamoLibro.jsx
│   ├── ListaPrestamos.jsx
│   └── VisualizacionArbol.jsx
├── App.jsx
├── index.css
└── main.jsx
```

## 🎯 Uso del Sistema

### 1. Dashboard
- Visualiza estadísticas generales del sistema
- Muestra información de estructuras lineales y no lineales
- Visualiza gráficamente la estructura de los árboles BST
- Historial reciente de operaciones

### 2. Libros
- Registrar nuevos libros con título, autor, ISBN, año y categoría
- Validación automática de ISBN único usando BST
- Buscar libros por diferentes criterios

### 3. Usuarios
- Registrar nuevos usuarios con nombre, documento, email y teléfono
- Validación automática de documento único usando BST
- Ver lista de usuarios registrados

### 4. Préstamos
- Realizar préstamos de libros a usuarios
- Ver y gestionar préstamos activos
- Devolver libros
- Ver reservas pendientes (Cola FIFO)

### 5. Búsqueda
- Buscar libros por título, autor, ISBN o categoría
- Búsqueda por ISBN optimizada con BST (O(log n))
- Ver disponibilidad de libros

## 📊 Estructuras de Datos - Decisiones de Diseño

### Arrays
- **Uso**: Almacenamiento principal de libros, usuarios y préstamos
- **Justificación**: Acceso directo por índice, fácil iteración, compatibilidad con búsquedas por múltiples criterios
- **Complejidad**: O(n) para búsqueda, O(1) para inserción
- **Ventajas**: Simplicidad, flexibilidad, fácil iteración

### Cola (Queue)
- **Uso**: Sistema de reservas de libros
- **Justificación**: Garantiza orden FIFO (First In, First Out) para reservas justas
- **Complejidad**: O(1) para todas las operaciones
- **Ventajas**: Fácil gestión de cola de espera, procesamiento ordenado

### Pila (Stack)
- **Uso**: Historial de operaciones
- **Justificación**: Orden LIFO (Last In, First Out) para mostrar operaciones recientes primero
- **Complejidad**: O(1) para todas las operaciones
- **Ventajas**: Acceso rápido a operaciones más recientes, gestión eficiente del historial

### Árbol Binario de Búsqueda (BST)
- **Uso**: 
  - Búsqueda eficiente de libros por ISBN
  - Búsqueda eficiente de usuarios por documento
- **Justificación**: 
  - Reduce la complejidad de búsqueda de O(n) a O(log n) en promedio
  - Permite validación rápida de duplicados (ISBN, documento)
  - Estructura ordenada que facilita búsquedas por clave única
- **Complejidad**: 
  - Búsqueda: O(log n) promedio, O(n) peor caso (árbol desbalanceado)
  - Inserción: O(log n) promedio, O(n) peor caso
  - Eliminación: O(log n) promedio, O(n) peor caso
- **Ventajas**: 
  - Búsqueda eficiente para grandes volúmenes de datos
  - Mantiene datos ordenados
  - Validación rápida de duplicados
- **Desventajas**: 
  - Puede desbalancearse con datos ordenados (llevando a O(n))
  - Requiere más memoria que arrays simples

### Comparación de Eficiencia

| Operación | Array | BST |
|-----------|-------|-----|
| Búsqueda por clave única | O(n) | O(log n) |
| Inserción | O(1) | O(log n) |
| Validación de duplicados | O(n) | O(log n) |
| Iteración completa | O(n) | O(n) |

## 💾 Persistencia de Datos

Los datos se almacenan automáticamente en el `localStorage` del navegador. Al cargar:
1. Se restauran los arrays de libros, usuarios y préstamos
2. Se reconstruyen los árboles BST desde los arrays
3. Se restauran las estructuras lineales (Cola y Pila)

## 🧪 Pruebas

Para probar el sistema:

1. **Registro y validación**:
   - Registra libros con diferentes ISBNs
   - Intenta registrar un libro con ISBN duplicado (debe fallar)
   - Registra usuarios con diferentes documentos
   - Intenta registrar un usuario con documento duplicado (debe fallar)

2. **Búsqueda eficiente**:
   - Busca libros por ISBN (usa BST, más rápido)
   - Busca libros por título o autor (usa array, búsqueda lineal)
   - Observa la diferencia en performance con muchos datos

3. **Visualización de árboles**:
   - Ve al Dashboard para ver la estructura de los árboles BST
   - Observa cómo se organizan los nodos
   - Registra más elementos y observa cómo crecen los árboles

4. **Sistema de reservas**:
   - Presta un libro que no está disponible
   - Verifica que se agregue a la cola de reservas
   - Devuelve el libro y verifica que se procese la reserva automáticamente

5. **Historial**:
   - Realiza varias operaciones
   - Verifica el historial en el Dashboard (orden LIFO)

## 📝 Notas para la Documentación

Este proyecto cumple con los requisitos de las actividades:

### Unidad 1 - Estructuras Lineales:
- ✅ Implementación de estructuras de datos lineales (Arrays, Queue, Stack)
- ✅ Interfaz de usuario intuitiva con Tailwind CSS
- ✅ Operaciones funcionales (registro, búsqueda, préstamo, devolución)
- ✅ Código bien documentado y comentado
- ✅ Buenas prácticas de programación
- ✅ Modularización del código

### Unidad 2 - Estructuras No Lineales:
- ✅ Implementación de Árbol Binario de Búsqueda (BST)
- ✅ Uso de árboles para mejorar eficiencia en búsquedas
- ✅ Justificación de elección de estructuras de datos
- ✅ Análisis de complejidad algorítmica
- ✅ Visualización de estructuras de árboles
- ✅ Comparación de eficiencia entre estructuras lineales y no lineales

## 🔍 Análisis de Eficiencia

### Búsqueda por ISBN (BST vs Array)
- **Con 10 libros**: Array O(10), BST O(3.3) - **Mejora: 66%**
- **Con 100 libros**: Array O(100), BST O(6.6) - **Mejora: 93%**
- **Con 1000 libros**: Array O(1000), BST O(10) - **Mejora: 99%**

### Validación de Duplicados
- **Array**: Debe recorrer todos los elementos O(n)
- **BST**: Búsqueda eficiente O(log n)
- **Mejora significativa** con grandes volúmenes de datos

## 🎓 Conceptos Aplicados

1. **Estructuras de Datos Lineales**: Arrays, Colas, Pilas
2. **Estructuras de Datos No Lineales**: Árboles Binarios de Búsqueda
3. **Complejidad Algorítmica**: Análisis Big O
4. **Algoritmos de Búsqueda**: Búsqueda binaria en árboles
5. **Algoritmos de Inserción**: Inserción en árboles balanceados
6. **Recorridos de Árboles**: In-order, Pre-order, Post-order
7. **Persistencia de Datos**: LocalStorage y reconstrucción de estructuras

## 👨‍💻 Autor

Sistema desarrollado para el curso de Estructura de Datos.

## 📄 Licencia

Este proyecto es de uso educativo.
