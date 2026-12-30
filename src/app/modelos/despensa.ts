import {Ingrediente, IngredienteDato} from './ingrediente';

export interface ProductoDespensa {
  ingrediente: Ingrediente;
  cantidad: number;
  caducidad: string;    // formato 'AAAA-MM-DD', igual que lo enviará el backend
}

export interface DespensaDato {

  id: number;
  ingrediente: IngredienteDato;
  cantidad: number;
  caducidad: string|null;

}

export interface ActualizarDespensaRequest{

  cantidad: number;
  caducidad: string|null;

}
