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
import {BuscarPorIngredientesResponse, RecetaDato} from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';
import { SesionService } from '../../servicios/sesion.service';
import {IngredienteService} from "../../servicios/ingrediente.service";
import {IngredienteDato} from "../../modelos/ingrediente";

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

  private ingredientesService = inject(IngredienteService);

  // recetas que llegan de la API
  recetas = signal<RecetaDato[]>([]);

  //¿Qué cocino hoy?

  // ¿Qué cocino hoy?
  modalCocinarAbierto = signal(false);
  textoIngrediente = '';
  resultadosIngredientes = signal<IngredienteDato[]>([]);
  elegidos = signal<IngredienteDato[]>([]);
  sugerencias = signal<BuscarPorIngredientesResponse[]>([]);
  buscando = signal(false);
  haBuscado = signal(false);
  errorCocinar = signal('');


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

  abrirCocinar(){
    this.textoIngrediente = '';
    this.resultadosIngredientes.set([]);
    this.elegidos.set([]);
    this.sugerencias.set([]);
    this.haBuscado.set(false);
    this.errorCocinar.set('');
    this.modalCocinarAbierto.set(true);
  }

  //hace lo mismo que el formulario de receta

  buscarIngredientes(){

    if (this.textoIngrediente.trim() === '') return;

    this.ingredientesService.buscar(this.textoIngrediente, 0).subscribe(pagina => {
      this.resultadosIngredientes.set(pagina.content);
    });

  }

}
