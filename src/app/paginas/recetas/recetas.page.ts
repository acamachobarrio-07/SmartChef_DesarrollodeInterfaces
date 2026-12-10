import { Component, inject, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { IonButton, IonContent, IonIcon, IonSpinner } from '@ionic/angular';

import { TarjetaRecetaComponent } from '../../componentes/tarjeta-receta/tarjeta-receta.component';
import { CabeceraComponent } from '../../componentes/cabecera/cabecera.component';
import { EstadoVacioComponent } from '../../componentes/estado-vacio/estado-vacio.component';

import { addIcons } from 'ionicons';
import { cloudOfflineOutline } from 'ionicons/icons';

import { FiltrosRecetas, RecetaDato } from '../../modelos/receta';
import { RecetaService } from '../../servicios/receta.service';

@Component({
  selector: 'app-recetas',
  templateUrl: './recetas.page.html',
  styleUrls: ['./recetas.page.scss'],
  imports: [
    FormsModule,
    IonButton,
    IonContent,
    IonIcon,
    IonSpinner,
    TarjetaRecetaComponent,
    CabeceraComponent,
    EstadoVacioComponent
  ]
})
export class RecetasPage implements OnInit {

  private recetaService = inject(RecetaService);

  // lo que llega de la API → signals
  recetas = signal<RecetaDato[]>([]);
  cargando = signal(true);
  error = signal('');
  hayMas = signal(false);

  // lo que cambia el usuario → variables normales
  pagina = 0;
  filtros: FiltrosRecetas = this.sinFiltros();

  panelFiltrosAbierto = false;
  mostrarDificultad = false;
  mostrarTiempo = false;

  constructor() {
    addIcons({ cloudOfflineOutline });
  }

  ngOnInit() {
    this.buscar();
  }

  // buscar desde la primera página (al abrir la pantalla o al cambiar un filtro)
  buscar(): void {
    this.pagina = 0;
    this.cargando.set(true);
    this.error.set('');

    this.recetaService.buscar(this.filtros, 0).subscribe({
      next: pagina => {
        this.recetas.set(pagina.content);
        this.hayMas.set(pagina.content.length === 20);
        this.cargando.set(false);
      },
      error: () => {
        this.error.set('No se han podido cargar las recetas');
        this.cargando.set(false);
      }
    });
  }

  // pedir la siguiente página y añadirla al final de la lista
  cargarMas(): void {
    this.pagina++;

    this.recetaService.buscar(this.filtros, this.pagina).subscribe(pagina => {
      this.recetas.set([...this.recetas(), ...pagina.content]);
      this.hayMas.set(pagina.content.length === 20);
    });
  }

  // quitar todos los filtros y volver a buscar
  limpiarFiltros(): void {
    this.filtros = this.sinFiltros();
    this.buscar();
  }

  private sinFiltros(): FiltrosRecetas {
    return {
      dificultad: '',
      tiempoMax: null,
      vegetariano: false,
      sinGluten: false,
      rapido: false,
      economico: false
    };
  }

}
