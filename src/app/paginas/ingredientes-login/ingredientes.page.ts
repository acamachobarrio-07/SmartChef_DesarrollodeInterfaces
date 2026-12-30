import { Component, OnInit, inject, signal } from '@angular/core';
import { RouterLink } from '@angular/router';
import { IonContent, IonIcon, IonModal, IonButton, IonSpinner } from '@ionic/angular';

import { addIcons } from 'ionicons';
import { addCircle, nutritionOutline, trashOutline } from 'ionicons/icons';

import { CabeceraComponent } from '../../componentes/cabecera/cabecera.component';
import { FormularioIngredienteComponent } from '../../componentes/formulario-ingrediente/formulario-ingrediente.component';
import { ConfirmacionRecetaComponent } from '../../componentes/confirmacion-receta/confirmacion-receta.component';

import { DespensaDato } from '../../modelos/despensa';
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
  hecho = false;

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

  abrirModificar(producto: DespensaDato): void {
    this.productoSeleccionado = producto;
    this.hecho = false;
    this.modalModificarAbierto = true;
  }

  abrirEliminar(producto: DespensaDato): void {
    this.productoSeleccionado = producto;
    this.hecho = false;
    this.modalEliminarAbierto = true;
  }

}
