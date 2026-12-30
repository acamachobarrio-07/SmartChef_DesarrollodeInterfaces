import { Coleccion } from '../modelos/coleccion';
import { RecetaDato } from '../modelos/receta';

// Recetas de ejemplo con la forma de la API, hasta conectar GET /colecciones
const ARROZ_BROCOLI: RecetaDato = {
  id: 10, nombre: 'Arroz integral con brócoli y tofu', descripcion: null,
  tiempo: 30, raciones: 3, calorias: 410, dificultad: 'MEDIO', fotos:[]
};

const BACALAO_TOMATE: RecetaDato = {
  id: 52, nombre: 'Bacalao con tomate al horno', descripcion: null,
  tiempo: 35, raciones: 2, calorias: 370, dificultad: 'MEDIO', fotos:[]
};

// Colecciones del usuario. "Favoritos" existe siempre y no se puede borrar.
export const COLECCIONES: Coleccion[] = [
  { id: 1, nombre: 'Favoritos', imagen: 'assets/fotos/tortilla.png', recetas: [ARROZ_BROCOLI] },
  { id: 2, nombre: 'Tortillas', imagen: 'assets/fotos/tortilla.png', recetas: [] },
  { id: 3, nombre: 'Pasta', imagen: 'assets/fotos/pasta.png', recetas: [] },
  { id: 4, nombre: 'Carne', imagen: 'assets/fotos/carne.png', recetas: [] },
  { id: 5, nombre: 'Pescado', imagen: 'assets/fotos/salmon.png', recetas: [BACALAO_TOMATE] },
  { id: 6, nombre: 'Rápidas', imagen: 'assets/fotos/salteado-garbanzos.png', recetas: [ARROZ_BROCOLI, BACALAO_TOMATE] }
];
