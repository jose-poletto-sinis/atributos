// Configuración para cms-web-apis
import { 
  atributos, 
  reglaValidacionAtributo, 
  editarAtributo, 
  eliminar, 
  actualizarReglaValidacionAtributo, 
  eliminarReglaValidacionAtributo 
} from 'cms-web-apis';

// Función para obtener atributos
export const getAtributos = async () => {
  try {
    return await atributos();
  } catch (error) {
    console.error('Error al obtener atributos:', error);
    throw error;
  }
};

// Función para obtener reglas de validación
export const getReglasValidacion = async () => {
  try {
    return await reglaValidacionAtributo();
  } catch (error) {
    console.error('Error al obtener reglas de validación:', error);
    throw error;
  }
};

// Función para crear un nuevo atributo
export const crearAtributo = async (atributo: any) => {
  try {
    // Usar la función editarAtributo de cms-web-apis para crear
    return await editarAtributo(atributo);
  } catch (error) {
    console.error('Error al crear atributo:', error);
    throw error;
  }
};

// Función para actualizar un atributo
export const actualizarAtributo = async (id: number, atributo: any) => {
  try {
    return await editarAtributo({ ...atributo, idAtributo: id });
  } catch (error) {
    console.error('Error al actualizar atributo:', error);
    throw error;
  }
};

// Función para eliminar un atributo
export const eliminarAtributo = async (id: number) => {
  try {
    return await eliminar({ id } as any);
  } catch (error) {
    console.error('Error al eliminar atributo:', error);
    throw error;
  }
};

// Función para crear una nueva regla de validación
export const crearReglaValidacion = async (regla: any) => {
  try {
    return await actualizarReglaValidacionAtributo(regla);
  } catch (error) {
    console.error('Error al crear regla de validación:', error);
    throw error;
  }
};

// Función para actualizar una regla de validación
export const actualizarReglaValidacion = async (id: number, regla: any) => {
  try {
    return await actualizarReglaValidacionAtributo({ ...regla, idReglaValidacion: id });
  } catch (error) {
    console.error('Error al actualizar regla de validación:', error);
    throw error;
  }
};

// Función para eliminar una regla de validación
export const eliminarReglaValidacion = async (id: number) => {
  try {
    return await eliminarReglaValidacionAtributo(id);
  } catch (error) {
    console.error('Error al eliminar regla de validación:', error);
    throw error;
  }
};
