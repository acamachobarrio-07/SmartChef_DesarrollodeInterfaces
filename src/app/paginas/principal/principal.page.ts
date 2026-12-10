import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import {
  IonContent,
  IonIcon,
  IonSearchbar
} from '@ionic/angular';

import { CabeceraComponent } from '../../componentes/cabecera/cabecera.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';

import { RecetaDato } from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';

@Component({
  selector: 'app-principal',
  templateUrl: './principal.page.html',
  styleUrls: ['./principal.page.scss'],
  imports: [
    IonContent,
    IonIcon,
    IonSearchbar,
    RouterLink,
    TarjetaRecetaComponent,
    CabeceraComponent
  ]
})
export class PrincipalPage implements OnInit {

  private recetaService = inject(RecetaService);

  // recetas que llegan de la API
  recetas = signal<RecetaDato[]>([]);

  ngOnInit() {
    // mostramos solo las tres primeras como recomendación
    this.recetaService.listar().subscribe(pagina => {
      this.recetas.set(pagina.content.slice(0, 3));
    });
  }

}
