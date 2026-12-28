import { Receta } from './receta';

// dia del plan semanal (Desayuno, comida, cena)
export interface DiaPlan {
  nombre: string;
  desayuno: Receta | null;
  comida: Receta | null;
  cena: Receta | null;
}
