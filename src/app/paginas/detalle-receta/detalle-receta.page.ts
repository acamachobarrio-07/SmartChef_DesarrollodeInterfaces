import { Component, inject, input, OnInit, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonBackButton, IonContent, IonIcon, IonModal, IonButton, IonSpinner } from '@ionic/angular';

import { addIcons } from 'ionicons';
import {
  arrowBackOutline,
  searchOutline,
  nutritionOutline,
  timeOutline,
  checkmarkCircle,
  flameOutline,
  heartOutline,
  heart,
  bookmarkOutline,
  bookmark,
  restaurantOutline
} from 'ionicons/icons';

import { RecetaDetalle } from '../../modelos/receta';
import { Coleccion } from '../../modelos/coleccion';
import { COLECCIONES } from '../../datos/colecciones';
import { SesionService } from '../../servicios/sesion.service';
import { RecetaService } from '../../servicios/receta.service';

import { TarjetaColeccionComponent } from '../../componentes/tarjeta-coleccion/tarjeta-coleccion.component';
import { ConfirmacionRecetaComponent } from '../../componentes/confirmacion-receta/confirmacion-receta.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

@Component({
  selector: 'app-detalle-receta',
  templateUrl: './detalle-receta.page.html',
  styleUrls: ['./detalle-receta.page.scss'],
  imports: [
    IonButton,
    IonBackButton,
    IonContent,
    IonIcon,
    IonModal,
    IonSpinner,
    RouterLink,
    TarjetaColeccionComponent,
    ConfirmacionRecetaComponent,
    EstadoVacioComponent
  ]
})
export class DetalleRecetaPage implements OnInit {

  // recibimos el id de la dirección
  id = input<string>();

  sesion = inject(SesionService);
  private recetaService = inject(RecetaService);

  // lo que llega de la API → signals
  receta = signal<RecetaDetalle | null>(null);   // null hasta que llegue
  cargando = signal(true);

  pasoActual = 0;

  meGusta = false;
  guardada = false;
  listaGuardada = false;

  // modal para guardar en una colección
  colecciones = COLECCIONES;
  modalColeccionesAbierto = false;
  coleccionElegida: Coleccion | null = null;

  // unidades
  unidades = {
    GRAMOS: 'g',
    MILILITROS: 'ml',
    UNIDADES: 'ud.'
  };

  // texto que se muestra para cada dificultad de la API
  dificultades = {
    FACIL: 'Fácil',
    MEDIO: 'Media',
    DIFICIL: 'Difícil'
  };

  constructor() {
    addIcons({
      arrowBackOutline,
      searchOutline,
      nutritionOutline,
      timeOutline,
      checkmarkCircle,
      flameOutline,
      heartOutline,
      heart,
      bookmarkOutline,
      bookmark,
      restaurantOutline
    });
  }

  // al abrir la página pedimos la receta del id de la dirección (/app/recetas/41)
  ngOnInit() {
    this.recetaService.obtener(Number(this.id())).subscribe({
      next: receta => {
        this.receta.set(receta);
        this.cargando.set(false);
      },
      error: () => {
        // 404: no existe o está retirada → se queda en null y sale «Receta no encontrada»
        this.cargando.set(false);
      }
    });
  }

  // pasamos al siguiente paso, al llegar al último volvemos al inicio
  avanzarPaso(totalPasos: number): void {
    if (this.pasoActual < totalPasos - 1) {
      this.pasoActual++;
    } else {
      this.pasoActual = 0;
    }
  }

  alternarMeGusta(): void {
    this.meGusta = !this.meGusta;
  }

  abrirGuardar(): void {
    this.coleccionElegida = null;
    this.modalColeccionesAbierto = true;
  }

  // mostramos la confirmación
  elegirColeccion(coleccion: Coleccion): void {
    this.coleccionElegida = coleccion;
    this.guardada = true;
  }

  alternarLista(): void {
    this.listaGuardada = !this.listaGuardada;
  }
}
