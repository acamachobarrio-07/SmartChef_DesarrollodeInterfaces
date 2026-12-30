import { Component, inject, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';

import {
  IonContent,
  IonIcon,
  IonSearchbar,
  IonPopover,
  IonRouterLink, IonSpinner, IonButton, IonNote, IonChip, IonModal
} from '@ionic/angular';

import { addIcons } from 'ionicons';

import {
  notificationsOutline,
  chevronForwardCircle,
  createOutline,
  logOutOutline, closeCircle, restaurantOutline
} from 'ionicons/icons';

import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import {BuscarPorIngredientesResponse, RecetaDato} from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';
import { SesionService } from '../../servicios/sesion.service';
import {IngredienteService} from "../../servicios/ingrediente.service";
import {IngredienteDato} from "../../modelos/ingrediente";
import {FormsModule} from "@angular/forms";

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
    TarjetaRecetaComponent,
    IonSpinner,
    IonButton,
    IonNote,
    IonChip,
    FormsModule,
    IonModal
  ]
})
export class InicioLoginPage implements OnInit {

  sesion = inject(SesionService);

  private recetaService = inject(RecetaService);

  private ingredientesService = inject(IngredienteService);

  // recetas que llegan de la API
  recetas = signal<RecetaDato[]>([]);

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
      logOutOutline,
      closeCircle,
      restaurantOutline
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

  elegirIngrediente(ingrediente:IngredienteDato){

    const yaEsta=this.elegidos().some(e => e.id === ingrediente.id);

    if (!yaEsta){
      this.elegidos.set([...this.elegidos(), ingrediente]);
    }

    this.textoIngrediente = '';
    this.resultadosIngredientes.set([]);

  }

  quitarIngrediente(id:number){

    const restantes = this.elegidos().filter(e => e.id !== id);
    this.elegidos.set(restantes)

  }

  cocinar(){

    const ids = this.elegidos().map(e => e.id);
    this.buscando.set(true);
    this.errorCocinar.set('');

    this.recetaService.buscarPorIngredientes(ids).subscribe({
      next: lista => {
        console.log('SUGERENCIAS', lista);
        this.buscando.set(false);
        this.haBuscado.set(true);
        this.sugerencias.set(lista);
      },

      error: err => {
      console.log('ERROR', err);
      this.buscando.set(false);
      this.errorCocinar.set(err.error?.detail ?? 'No se han podido buscar las recetas');
    }
    });
  }
}
