export interface Ingrediente {
  id: number;
  nombre: string;
  unidad: 'GRAMOS' | 'MILILITROS' | 'UNIDADES';
  calorias: number;
  precio: number;
  vegetariano: boolean;
  sinGluten: boolean;
  imagen?: string;
  categoria?: string;
}

export interface IngredienteDato {
  id: number;
  nombre: string;
  tipoCantidad: 'GRAMOS' | 'MILILITROS' | 'UNIDADES';
  calorias: number;
  precio: number;
  foto: string | null;
}
