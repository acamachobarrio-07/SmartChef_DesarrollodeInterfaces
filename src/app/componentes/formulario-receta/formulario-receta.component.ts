import { Component, inject, input, OnInit, signal } from '@angular/core';
import { FormsModule } from '@angular/forms';

import { RecetaDetalle, RecetaRequest } from '../../modelos/receta';
import { IngredienteDato } from '../../modelos/ingrediente';
import { IngredienteService } from '../../servicios/ingrediente.service';

@Component({
  selector: 'app-formulario-receta',
  templateUrl: './formulario-receta.component.html',
  styleUrls: ['./formulario-receta.component.scss'],
  imports: [FormsModule]
})
export class FormularioRecetaComponent implements OnInit {

  private ingredienteService = inject(IngredienteService);

  // sino pasamos ninguna receta, el formulario es para añadir, sino modificamos
  receta = input<RecetaDetalle | null>(null);

  formulario = input.required<RecetaRequest>();

  textos: string[] = [];

  unidades: string[] = [];

  //fila en la que se esta buscando y lo que ha devuelto la API
  filaBuscando = signal<number | null>(null);
  resultados = signal<IngredienteDato[]>([]);

  tiposCantidad = {
    GRAMOS: 'gramos',
    MILILITROS: 'mililitros',
    UNIDADES: 'unidades'
  };

  ngOnInit() {
    const receta = this.receta();

    if (receta) {
      this.textos = receta.ingredientes.map(i => i.nombre);
      this.unidades = receta.ingredientes.map(i => this.tiposCantidad[i.tipoCantidad]);
    } else {
      this.textos = this.formulario().ingredientes.map(() => '');
      this.unidades = this.formulario().ingredientes.map(() => '');
    }
  }

  // ingrediente

  buscarIngrediente(fila: number): void {
    this.filaBuscando.set(fila);
    this.ingredienteService.buscar(this.textos[fila], 0).subscribe(pagina => {
      this.resultados.set(pagina.content);
    });
  }

  elegirIngrediente(fila: number, ingrediente: IngredienteDato): void {
    this.formulario().ingredientes[fila].idIngrediente = ingrediente.id;
    this.textos[fila] = ingrediente.nombre;
    this.unidades[fila] = this.tiposCantidad[ingrediente.tipoCantidad];
    this.filaBuscando.set(null);
  }

  anadirIngrediente(): void {
    this.formulario().ingredientes.push({ idIngrediente: null, cantidad: null });
    this.textos.push('');
    this.unidades.push('');
  }

  eliminarIngrediente(fila: number): void {
    this.formulario().ingredientes.splice(fila, 1);
    this.textos.splice(fila, 1);
    this.unidades.splice(fila, 1);
    this.filaBuscando.set(null);
  }

  // pasos de la receta

  anadirPaso(): void {
    const pasos = this.formulario().pasos;
    pasos.push({ numero: pasos.length + 1, descripcion: '' });
  }

  eliminarPaso(posicion: number): void {
    const pasos = this.formulario().pasos;
    pasos.splice(posicion, 1);

    pasos.forEach((paso, i) => paso.numero = i + 1);
  }

}
