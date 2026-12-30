import {Ingrediente, IngredienteDato} from './ingrediente';

// ingrediente de una receta con su cantidad
export interface IngredienteReceta {
  ingrediente: Ingrediente;
  cantidad: number;
}

// receta de los datos de ejemplo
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

// cada receta de la página
export interface RecetaDato {
  id: number;
  nombre: string;
  descripcion: string | null;
  tiempo: number | null;
  raciones: number | null;
  calorias: number | null;
  dificultad: 'FACIL' | 'MEDIO' | 'DIFICIL' | null;
  fotos: string[];
}

// IngredienteRecetaResponse
export interface IngredienteRecetaDato {
  idIngrediente: number;
  nombre: string;
  cantidad: number;
  tipoCantidad: 'GRAMOS' | 'MILILITROS' | 'UNIDADES';
}

// PasoRecetaResponse
export interface PasoDato {
  numero: number;
  descripcion: string;
}

// RecetaDetalleResponse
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


// filtros
export interface FiltrosRecetas {
  dificultad: string;
  tiempoMax: number | null;
  vegetariano: boolean;
  sinGluten: boolean;
  rapido: boolean;
  economico: boolean;
}

// IngredienteRecetaRequest
export interface IngredienteRecetaRequest {
  idIngrediente: number | null;
  cantidad: number | null;
}

// PasoRecetaRequest
export interface PasoRecetaRequest {
  numero: number;
  descripcion: string;
}

// POST /recetas (GuardarRecetaRequest)
export interface RecetaRequest {
  nombre: string;
  descripcion: string;
  raciones: number | null;
  tiempo: number | null;
  dificultad: 'FACIL' | 'MEDIO' | 'DIFICIL' | '';
  ingredientes: IngredienteRecetaRequest[];
  pasos: PasoRecetaRequest[];
}

//BuscarPorIngredienteRequest

export interface BuscarPorIngredientesRequest{

  idUsuario?: number;
  idsIngredientes: number[];

}

//BuscarPorIngredienteResponse

export interface BuscarPorIngredientesResponse{

  receta: RecetaDato;
  ingredientesCoincidentes: number;
  ingredientesTotales: number;
  porcentajeCoincidencia: number;
  ingredientesFaltantes: IngredienteDato[];

}
