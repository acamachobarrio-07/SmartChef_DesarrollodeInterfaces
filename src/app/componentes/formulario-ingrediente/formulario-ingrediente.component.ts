import {
  IonDatetime,
  IonDatetimeButton,
  IonIcon,
  IonInput,
  IonItem,
  IonLabel,
  IonList,
  IonModal,
  IonSelect,
  IonSelectOption
} from '@ionic/angular';

import { addIcons } from 'ionicons';
import { nutritionOutline } from 'ionicons/icons';

import { Ingrediente } from '../../modelos/ingrediente';

@Component({
  selector: 'app-formulario-ingrediente',
  templateUrl: './formulario-ingrediente.component.html',
  styleUrls: ['./formulario-ingrediente.component.scss'],
  imports: [
    IonDatetime,
    IonDatetimeButton,
    IonIcon,
    IonInput,
    IonItem,
    IonLabel,
    IonList,
    IonModal,
    IonSelect,
    IonSelectOption
  ]
})
export class FormularioIngredienteComponent {

  ingrediente = input.required<Ingrediente>();

  titulo = input<string>('Añadir ingrediente');

  constructor() {
    addIcons({ nutritionOutline });
  }

}
