import { useState } from 'react';

function UsuarioForm({ servicio, onActualizar }) {
  const [formData, setFormData] = useState({
    nombre: '',
    documento: '',
    email: '',
    telefono: ''
  });
  const [mensaje, setMensaje] = useState('');

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!formData.nombre || !formData.documento || !formData.email) {
      setMensaje('Por favor complete todos los campos requeridos');
      return;
    }

    try {
      servicio.registrarUsuario(formData);
      setMensaje('Usuario registrado exitosamente');
      setFormData({
        nombre: '',
        documento: '',
        email: '',
        telefono: ''
      });
      onActualizar();
    } catch (error) {
      setMensaje(error.message || 'Error al registrar el usuario');
    }
    
    setTimeout(() => setMensaje(''), 3000);
  };

  return (
    <div className="bg-white rounded-lg shadow-md p-6">
      <h2 className="text-2xl font-bold text-gray-800 mb-4">Registrar Nuevo Usuario</h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Nombre Completo <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="nombre"
            value={formData.nombre}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-1">
            Documento de Identidad <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            name="documento"
            value={formData.documento}
            onChange={handleChange}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            required
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Email <span className="text-red-500">*</span>
            </label>
            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Teléfono
            </label>
            <input
              type="tel"
              name="telefono"
              value={formData.telefono}
              onChange={handleChange}
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-indigo-500 focus:border-transparent"
            />
          </div>
        </div>

        {mensaje && (
          <div className={`p-3 rounded-lg ${
            mensaje.includes('exitosamente') ? 'bg-green-100 text-green-800' : 'bg-red-100 text-red-800'
          }`}>
            {mensaje}
          </div>
        )}

        <button
          type="submit"
          className="w-full bg-indigo-600 text-white py-2 px-4 rounded-lg hover:bg-indigo-700 transition-colors font-semibold"
        >
          Registrar Usuario
        </button>
      </form>

      {/* Lista de usuarios registrados */}
      <div className="mt-6">
        <h3 className="text-lg font-semibold text-gray-800 mb-3">Usuarios Registrados (Array)</h3>
        <div className="space-y-2 max-h-60 overflow-y-auto">
          {servicio.usuarios.length === 0 ? (
            <p className="text-gray-500 text-center py-4">No hay usuarios registrados</p>
          ) : (
            servicio.usuarios.map(usuario => (
              <div key={usuario.id} className="p-3 bg-gray-50 rounded-lg">
                <p className="font-semibold text-gray-800">{usuario.nombre}</p>
                <p className="text-sm text-gray-600">Doc: {usuario.documento} | Email: {usuario.email}</p>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}

export default UsuarioForm;

