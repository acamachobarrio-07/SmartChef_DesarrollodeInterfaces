import {Component, inject, OnInit, signal} from '@angular/core';
import {IonContent, IonModal, IonButton, IonSearchbar} from '@ionic/angular';
import { IngredienteService } from '../../servicios/ingrediente.service';
import { CabeceraComponent } from '../../componentes/cabecera/cabecera.component';
import { TarjetaCategoriaComponent } from '../../componentes/tarjeta-categoria/tarjeta-categoria.component';
import { TarjetaIngredienteComponent } from '../../componentes/tarjeta-ingrediente/tarjeta-ingrediente.component';
import { FormularioIngredienteComponent } from '../../componentes/formulario-ingrediente/formulario-ingrediente.component';
import { ConfirmacionRecetaComponent } from '../../componentes/confirmacion-receta/confirmacion-receta.component';

import {Ingrediente, IngredienteDato} from '../../modelos/ingrediente';
import { INGREDIENTES } from '../../datos/ingredientes';
import {DespensaService} from "../../servicios/despensa.service";
import {AuthService} from "../../servicios/auth.service";
import {ActualizarDespensaRequest} from "../../modelos/despensa";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-anadir-ingredientes',
  templateUrl: './anadir-ingredientes.page.html',
  styleUrls: ['./anadir-ingredientes.page.scss'],
  imports: [
    IonContent,
    IonModal,
    IonButton,
    CabeceraComponent,
    TarjetaCategoriaComponent,
    TarjetaIngredienteComponent,
    FormularioIngredienteComponent,
    ConfirmacionRecetaComponent,
    FormsModule,
    IonSearchbar
  ]
})
export class AnadirIngredientesPage implements OnInit {

  private ingredienteService = inject(IngredienteService);
  private despensaService = inject(DespensaService);
  private authService = inject(AuthService);
  textoBusqueda='';
  resultados=signal<IngredienteDato[]>([]);
  formularioDespensa: ActualizarDespensaRequest = {cantidad: 0, caducidad: null };

  modalAbierto = false;
  ingredienteSeleccionado: IngredienteDato | null=null;
  anadido = signal(false);

  ngOnInit(): void {
     this.buscar();
  }

  buscar(){

    this.ingredienteService.buscar(this.textoBusqueda, 0).subscribe(
      pagina=>{
        this.resultados.set(pagina.content)
      })

  }


  abrirAnadir(ingrediente: IngredienteDato): void {
    this.ingredienteSeleccionado = ingrediente;
    this.formularioDespensa={cantidad: 0, caducidad: null};
    this.anadido.set(false);
    this.modalAbierto = true;
  }

  anadir(): void {
    if (!this.ingredienteSeleccionado) return;

    this.despensaService.guardar(
      this.authService.idUsuario(),
      this.ingredienteSeleccionado.id,
      {
        cantidad: this.formularioDespensa.cantidad,
        caducidad: this.formularioDespensa.caducidad?.substring(0, 10) ?? null      }
    ).subscribe({
      next: () => {
        console.log('añadido', this.ingredienteSeleccionado);
        this.anadido.set(true);
      },
      error: err => console.log('ERROR GUARDAR CAMBIOS', err)
    });
  }

}
