import { Component, input } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonIcon } from '@ionic/angular';

import { addIcons } from 'ionicons';
import { restaurantOutline, timeOutline, checkmarkCircle, flameOutline, chevronForwardCircle } from 'ionicons/icons';

import { RecetaDato } from '../../modelos/receta';

@Component({
  selector: 'app-tarjeta-receta',
  templateUrl: './tarjeta-receta.component.html',
  styleUrls: ['./tarjeta-receta.component.scss'],
  imports: [IonIcon, RouterLink],
})
export class TarjetaRecetaComponent {

  // receta que llega de la API (GET /recetas)
  receta = input.required<RecetaDato>();

  // ver abre el detalle
  modo = input<'ver' | 'modificar' | 'eliminar'>('ver');

  // texto que se muestra para cada dificultad de la API
  dificultades = {
    FACIL: 'Fácil',
    MEDIO: 'Media',
    DIFICIL: 'Difícil'
  };

  constructor() {
    addIcons({ restaurantOutline, timeOutline, checkmarkCircle, flameOutline, chevronForwardCircle });
  }

}
