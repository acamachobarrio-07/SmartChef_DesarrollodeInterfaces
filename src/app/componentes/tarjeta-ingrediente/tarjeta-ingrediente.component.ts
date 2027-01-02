import { Component, input } from '@angular/core';
import { IonIcon } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {addCircle, nutritionOutline} from 'ionicons/icons';

import {IngredienteDato} from '../../modelos/ingrediente';

@Component({
  selector: 'app-tarjeta-ingrediente',
  templateUrl: './tarjeta-ingrediente.component.html',
  styleUrls: ['./tarjeta-ingrediente.component.scss'],
  imports: [
    IonIcon
  ]
})
export class TarjetaIngredienteComponent {

  ingrediente = input.required<IngredienteDato>();

  constructor() {
    addIcons({
      addCircle,
      nutritionOutline
    });
  }

}
