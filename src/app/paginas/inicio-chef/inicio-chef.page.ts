import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import {IonButton, IonContent, IonIcon, IonLabel, IonModal, IonNote, IonPopover, IonSegment, IonSegmentButton, ToastController} from '@ionic/angular';

import { FormularioRecetaComponent } from '../../componentes/formulario-receta/formulario-receta.component';
import { ConfirmacionRecetaComponent } from '../../componentes/confirmacion-receta/confirmacion-receta.component';
import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { MenuPerfilComponent } from '../../componentes/menu-perfil/menu-perfil.component';
import { RankingRecetasComponent } from '../../componentes/ranking-recetas/ranking-recetas.component';

import { RecetaDato, RecetaDetalle, RecetaRequest } from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';

import { PERIODO_INFORME, RECETAS_MAS_COCINADAS, RECETAS_MAS_GUARDADAS } from '../../datos/informes';
import { AuthService } from '../../servicios/auth.service';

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
    MenuPerfilComponent,
    RankingRecetasComponent,
    ConfirmacionRecetaComponent,
    TarjetaRecetaComponent
  ]
})
export class InicioChefPage implements OnInit {

  private toastCtrl = inject(ToastController);
  private recetaService = inject(RecetaService);
  private authService = inject(AuthService);

  nombreChef = this.authService.nombre(); //nombre de usuario pillandolo de authService

  recetasChef = signal<RecetaDato[]>([]);

  modalAnadirAbierto = signal(false);
  guardando = signal(false);
  errorFormulario = signal('');

  formulario: RecetaRequest = this.vacio();
  idEditando: number | null = null;
  recetaEditando = signal<RecetaDetalle | null>(null);

  modalRecetasAbierto = false;
  accion: 'modificar' | 'eliminar' = 'modificar';
  pantalla = signal('lista');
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
    this.idEditando=null;
    this.recetaEditando.set(null);
    this.formulario = this.vacio();
    this.errorFormulario.set('');
    this.modalAnadirAbierto.set(true);
  }

  editar(receta: RecetaDato): void {
    this.modalRecetasAbierto = false;

    this.recetaService.obtener(receta.id).subscribe(detalle => {
      this.idEditando = receta.id;
      this.recetaEditando.set(detalle);

      // de lo que se recibe a lo que se envía
      this.formulario = {
        nombre: detalle.receta.nombre,
        descripcion: detalle.receta.descripcion ?? '',
        raciones: detalle.receta.raciones,
        tiempo: detalle.receta.tiempo,
        dificultad: detalle.receta.dificultad ?? '',
        ingredientes: detalle.ingredientes.map(i => ({ idIngrediente: i.idIngrediente, cantidad: i.cantidad })),
        pasos: detalle.pasos.map(p => ({ numero: p.numero, descripcion: p.descripcion }))
      };

      this.errorFormulario.set('');
      this.modalAnadirAbierto.set(true);
    });
  }

  guardar(): void {
    this.guardando.set(true);
    console.log('ENVIANDO', this.formulario);

    const peticion = this.idEditando === null
      ? this.recetaService.crear(this.formulario)
      : this.recetaService.actualizar(this.idEditando, this.formulario);

    peticion.subscribe({
      next: receta => {
        console.log('CREADA', receta);
        this.guardando.set(false);
        this.modalAnadirAbierto.set(false);
        this.cargar();
        this.avisar(this.idEditando === null ? 'Receta creada' : 'Cambios guardados');
      },
      error: err => {
        console.log('ERROR', err);
        this.guardando.set(false);
        this.errorFormulario.set(err.error?.detail ?? 'No se ha podido guardar');
      }
    });
  }

  // abrimos la lista de las recetas para modificar o eliminar
  abrirRecetas(accion: 'modificar' | 'eliminar'): void {
    this.accion = accion;
    this.pantalla.set('lista');
    this.recetaSeleccionada = null;
    this.modalRecetasAbierto = true;
  }

  seleccionarReceta(receta: RecetaDato): void {
    this.recetaSeleccionada = receta;

    if (this.accion === 'modificar') {
      this.editar(receta);
    } else {
      this.pantalla.set('aviso');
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

  //aviso de que la receta se ha eliminado correctamente, le pasamos como parámetro el color y el mensaje
  private async avisar(mensaje: string, color = 'success') {
    const toast = await this.toastCtrl.create({ message: mensaje, duration: 2000, color });
    await toast.present();
  }

  eliminar(): void {
    if(!this.recetaSeleccionada) return;

    this.recetaService.cambiarEstado(this.recetaSeleccionada.id).subscribe({
      next:() => {
        console.log('RETIRADA', this.recetaSeleccionada);
        this.cargar();
        this.pantalla.set('listo');
    },
      error: err => this.avisar(err.error?.detail ?? 'No se ha podido eliminar', 'danger')});
    }

}
