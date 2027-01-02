import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonModal, IonButton, IonSpinner } from '@ionic/angular';

import { addIcons } from 'ionicons';
import { addCircle, nutritionOutline, trashOutline } from 'ionicons/icons';

import { CabeceraComponent } from '../../componentes/cabecera/cabecera.component';
import { FormularioIngredienteComponent } from '../../componentes/formulario-ingrediente/formulario-ingrediente.component';
import { ConfirmacionRecetaComponent } from '../../componentes/confirmacion-receta/confirmacion-receta.component';

import {ActualizarDespensaRequest, DespensaDato} from '../../modelos/despensa';
import { DespensaService } from '../../servicios/despensa.service';
import { AuthService } from '../../servicios/auth.service';

@Component({
  selector: 'app-ingredientes-login',
  templateUrl: './ingredientes.page.html',
  styleUrls: ['./ingredientes.page.scss'],
  imports: [
    IonButton,
    IonContent,
    IonIcon,
    IonModal,
    IonSpinner,
    RouterLink,
    CabeceraComponent,
    FormularioIngredienteComponent,
    ConfirmacionRecetaComponent
  ]
})
export class IngredientesPage implements OnInit {

  private authService = inject(AuthService);
  private despensaService = inject(DespensaService);

  despensa = signal<DespensaDato[]>([]);
  cargando = signal(true);
  error = signal(false);

  unidades = {
    GRAMOS: 'gramos',
    MILILITROS: 'mililitros',
    UNIDADES: 'unidades'
  };

  modalModificarAbierto = false;
  modalEliminarAbierto = false;
  productoSeleccionado: DespensaDato | null = null;
  formularioDespensa: ActualizarDespensaRequest = {cantidad: 0, caducidad: null };
  hecho = signal(false);

  constructor() {
    addIcons({ addCircle, nutritionOutline, trashOutline });
  }

  ngOnInit() {
    this.cargar();
  }

  cargar(): void {
    this.cargando.set(true);

    this.despensaService.listar(this.authService.idUsuario()).subscribe({
      next: lista => {
        console.log(lista);
        this.despensa.set(lista);
        this.cargando.set(false);
      },
      error: err => {
        console.log('ERROR DESPENSA', err);
        this.error.set(true);
        this.cargando.set(false);
      }
    });
  }

  eliminar(): void {
    if (!this.productoSeleccionado) return;

    this.despensaService.guardar(this.authService.idUsuario(), this.productoSeleccionado.ingrediente.id, { cantidad: 0, caducidad: null }).subscribe({
      next: () => {
        console.log('ELIMINADO', this.productoSeleccionado);
        this.cargar();
        this.hecho.set(true);
      },
      error: err => console.log('ERROR ELIMINAR', err)
    });
  }

  guardarCambios(): void {
    if (!this.productoSeleccionado) return;

    this.despensaService.guardar(
      this.authService.idUsuario(),
      this.productoSeleccionado.ingrediente.id,
      {
        cantidad: this.formularioDespensa.cantidad,
        caducidad: this.formularioDespensa.caducidad
      }
    ).subscribe({
      next: () => {
        console.log('MODIFICADO', this.productoSeleccionado);
        console.log('ENVIANDO', this.formularioDespensa);
        this.cargar();
        this.hecho.set(true);
      },
      error: err => console.log('ERROR GUARDAR CAMBIOS', err)
    });
  }


  abrirModificar(producto: DespensaDato): void {
    this.productoSeleccionado = producto;
    this.hecho.set(false);
    this.formularioDespensa.cantidad = producto.cantidad;
    this.formularioDespensa.caducidad = producto.caducidad;
    this.modalModificarAbierto = true;
  }

  abrirEliminar(producto: DespensaDato): void {
    this.productoSeleccionado = producto;
    this.hecho.set(false);
    this.modalEliminarAbierto = true;
  }

}
