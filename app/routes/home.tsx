import { Link } from 'react-router';

export default function Home() {
  return (
    <div className="container mx-auto p-4">
      <h1 className="text-3xl font-bold mb-6">Sistema de Gestión de Atributos</h1>
      
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Definir Atributos</h2>
          <p className="text-gray-600 mb-4">
            Gestiona los atributos de productos y sus configuraciones.
          </p>
          <Link 
            to="/CMSDefinirAtributosProductos" 
            className="bg-blue-500 hover:bg-blue-600 text-white px-4 py-2 rounded"
          >
            Ir a Atributos
          </Link>
        </div>
        
        <div className="bg-white p-6 rounded-lg shadow-md">
          <h2 className="text-xl font-semibold mb-4">Reglas de Validación</h2>
          <p className="text-gray-600 mb-4">
            Configura las reglas de validación para los atributos.
          </p>
          <Link 
            to="/CMSDefinirReglasValidacionAtributos" 
            className="bg-green-500 hover:bg-green-600 text-white px-4 py-2 rounded"
          >
            Ir a Reglas
          </Link>
        </div>
      </div>
    </div>
  );
}

