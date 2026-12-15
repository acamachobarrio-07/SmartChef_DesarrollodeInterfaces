import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {IonButton, IonContent, IonIcon, IonLabel, IonModal, IonNote, IonPopover, IonSegment, IonSegmentButton, ToastController} from '@ionic/angular';

import { FormularioRecetaComponent } from '../../componentes/formulario-receta/formulario-receta.component';
import { ConfirmacionRecetaComponent } from '../../componentes/confirmacion-receta/confirmacion-receta.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { MenuPerfilComponent } from '../../componentes/menu-perfil/menu-perfil.component';
import { RankingRecetasComponent } from '../../componentes/ranking-recetas/ranking-recetas.component';

import { RecetaDato, RecetaRequest } from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';

import { PERFIL_CHEF } from '../../datos/perfiles';
import { PERIODO_INFORME, RECETAS_MAS_COCINADAS, RECETAS_MAS_GUARDADAS } from '../../datos/informes';

import { addIcons } from 'ionicons';
import {
  addOutline,
  createOutline,
  trashOutline,
  chevronForwardOutline,
  barChartOutline
} from 'ionicons/icons';

@Component({
  selector: 'app-inicio-chef',
  templateUrl: './inicio-chef.page.html',
  styleUrls: ['./inicio-chef.page.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonContent,
    IonIcon,
    IonLabel,
    IonModal,
    IonNote,
    IonPopover,
    IonSegment,
    IonSegmentButton,
    FormularioRecetaComponent,
    ConfirmacionRecetaComponent,
    TarjetaRecetaComponent,
    MenuPerfilComponent,
    RankingRecetasComponent
  ]
})
export class InicioChefPage implements OnInit {

  private toastCtrl = inject(ToastController);
  private recetaService = inject(RecetaService);

  nombreChef = PERFIL_CHEF.nombre;

  recetasChef = signal<RecetaDato[]>([]);

  modalAnadirAbierto = signal(false);
  guardando = signal(false);
  errorFormulario = signal('');

  formulario: RecetaRequest = this.vacio();

  modalRecetasAbierto = false;
  accion: 'modificar' | 'eliminar' = 'modificar';
  pantalla = 'lista';
  recetaSeleccionada: RecetaDato | null = null;

  modalInformesAbierto = false;
  vistaInforme = 'cocinadas';
  periodoInforme = PERIODO_INFORME;
  recetasMasCocinadas = RECETAS_MAS_COCINADAS;
  recetasMasGuardadas = RECETAS_MAS_GUARDADAS;

  constructor() {
    addIcons({
      addOutline,
      createOutline,
      trashOutline,
      chevronForwardOutline,
      barChartOutline
    });
  }

  ngOnInit() {
    this.cargar();
  }

  cargar(): void {
    this.recetaService.listar().subscribe(pagina => {
      this.recetasChef.set(pagina.content);
    });
  }

  abrirAnadir(): void {
    this.formulario = this.vacio();
    this.errorFormulario.set('');
    this.modalAnadirAbierto.set(true);
  }

  guardar(): void {
    this.guardando.set(true);

    this.recetaService.crear(this.formulario).subscribe({
      next: () => {
        this.guardando.set(false);
        this.modalAnadirAbierto.set(false);   // cerrar
        this.cargar();                        // recargar la lista
        this.avisar('Receta creada');
      },
      error: err => {
        this.guardando.set(false);
        this.errorFormulario.set(err.error?.detail ?? 'No se ha podido guardar');
      }
    });
  }

  // abrimos la lista de las recetas para modificar o eliminar
  abrirRecetas(accion: 'modificar' | 'eliminar'): void {
    this.accion = accion;
    this.pantalla = 'lista';
    this.recetaSeleccionada = null;
    this.modalRecetasAbierto = true;
  }

  seleccionarReceta(receta: RecetaDato): void {
    this.recetaSeleccionada = receta;

    if (this.accion === 'modificar') {
      // el formulario se abre con los datos que ya tenemos de la receta
      this.formulario = {
        ...this.vacio(),
        nombre: receta.nombre,
        descripcion: receta.descripcion ?? '',
        tiempo: receta.tiempo,
        raciones: receta.raciones,
        dificultad: receta.dificultad ?? ''
      };
      this.pantalla = 'formulario';
    } else {
      this.pantalla = 'aviso';
    }
  }

  // formulario vacío: una fila de ingrediente y un paso para empezar
  private vacio(): RecetaRequest {
    return {
      nombre: '',
      descripcion: '',
      raciones: null,
      tiempo: null,
      dificultad: '',
      ingredientes: [{ idIngrediente: null, cantidad: null }],
      pasos: [{ numero: 1, descripcion: '' }]
    };
  }

  private async avisar(mensaje: string) {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color: 'success' });
    await toast.present();
  }
}
