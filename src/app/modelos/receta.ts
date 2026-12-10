import { Ingrediente } from './ingrediente';

// Ingrediente de una receta con su cantidad (en la unidad del ingrediente)
export interface IngredienteReceta {
  ingrediente: Ingrediente;
  cantidad: number;
}

// Receta de los datos de ejemplo (la siguen usando las pantallas sin conectar)
export interface Receta {
  id: number;
  nombre: string;
  imagen: string;
  tiempo: number;
  dificultad: 'Fácil' | 'Media' | 'Difícil';
  disponibles: number;
  ingredientes: string[];
  vegetariano: boolean;
  sinGluten: boolean;
  rapido: boolean;
  economico: boolean;

  descripcion?: string;
  raciones?: number;
  ingredientesReceta?: IngredienteReceta[];
  pasos?: string[];
  coste?: number;
  calorias?: number;
}

// GET /recetas : cada receta de la página (RecetaResponse)
export interface RecetaDato {
  id: number;
  nombre: string;
  descripcion: string | null;
  tiempo: number | null;
  raciones: number | null;
  calorias: number | null;
  dificultad: 'FACIL' | 'MEDIO' | 'DIFICIL' | null;
}

// IngredienteRecetaResponse en nuestra API
export interface IngredienteRecetaDato {
  idIngrediente: number;
  nombre: string;
  cantidad: number;
  tipoCantidad: 'GRAMOS' | 'MILILITROS' | 'UNIDADES';
}

// PasoRecetaResponse en nuestra API
export interface PasoDato {
  numero: number;
  descripcion: string;
}

// RecetaDetalleResponse en nuestra API
export interface RecetaDetalle {
  receta: RecetaDato;
  costePorRacion: number | null;
  vegetariano: boolean;
  sinGluten: boolean;
  rapido: boolean;
  economico: boolean;
  ingredientes: IngredienteRecetaDato[];
  pasos: PasoDato[];
}


// Filtros que aplicamos en RecetaRequest
export interface FiltrosRecetas {
  dificultad: string;
  tiempoMax: number | null;
  vegetariano: boolean;
  sinGluten: boolean;
  rapido: boolean;
  economico: boolean;
}
