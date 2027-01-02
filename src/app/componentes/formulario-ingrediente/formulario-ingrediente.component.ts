import { Component, input } from '@angular/core';
import {
  IonDatetime,
  IonDatetimeButton,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { nutritionOutline } from 'ionicons/icons';

import {IngredienteDato} from '../../modelos/ingrediente';
import {ActualizarDespensaRequest} from "../../modelos/despensa";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-formulario-ingrediente',
  templateUrl: './formulario-ingrediente.component.html',
  styleUrls: ['./formulario-ingrediente.component.scss'],
  imports: [
    IonDatetime,
    IonDatetimeButton,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    FormsModule
  ]
})
export class FormularioIngredienteComponent {

  ingrediente= input.required<IngredienteDato>();

  formulario = input.required<ActualizarDespensaRequest>();

  titulo = input<string>('Añadir ingrediente');

  unidades = {
    GRAMOS: 'gramos',
    MILILITROS: 'mililitros',
    UNIDADES: 'unidades'
  };

  constructor() {
    addIcons({ nutritionOutline });
  }

  cambiarFecha(event: any): void {
    this.formulario().caducidad = event.detail.value;
  }

}
