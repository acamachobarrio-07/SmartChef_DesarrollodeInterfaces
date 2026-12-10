import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSearchbar,
  IonPopover,
  IonRouterLink
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  notificationsOutline,
  chevronForwardCircle,
  createOutline,
  logOutOutline
} from 'ionicons/icons';

import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { RecetaDato } from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';
import { SesionService } from '../../servicios/sesion.service';

@Component({
  selector: 'app-inicio-login',
  templateUrl: './inicio-login.page.html',
  styleUrls: ['./inicio-login.page.scss'],
  imports: [
    IonContent,
    IonIcon,
    IonSearchbar,
    IonPopover,
    RouterLink,
    IonRouterLink,
    TarjetaRecetaComponent
  ]
})
export class InicioLoginPage implements OnInit {

  sesion = inject(SesionService);

  private recetaService = inject(RecetaService);

  // recetas que llegan de la API
  recetas = signal<RecetaDato[]>([]);

  constructor() {
    addIcons({
      notificationsOutline,
      chevronForwardCircle,
      createOutline,
      logOutOutline
    });
  }

  ngOnInit() {
    // mostramos solo las tres primeras como recomendación
    this.recetaService.listar().subscribe(pagina => {
      this.recetas.set(pagina.content.slice(0, 3));
    });
  }

}
