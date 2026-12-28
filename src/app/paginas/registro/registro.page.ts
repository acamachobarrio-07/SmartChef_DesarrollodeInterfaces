import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';

import {
  IonContent,
  IonInput,
  IonButton,
  IonIcon,
  IonRouterLink, IonNote
} from '@ionic/angular';

import {RegistroUsuarioRequest} from "../../modelos/auth";
import {AuthService} from "../../servicios/auth.service";
import {FormsModule} from "@angular/forms";
@Component({
  selector: 'app-registro',
  templateUrl: './registro.page.html',
  styleUrls: ['./registro.page.scss'],
  imports: [
    IonContent,
    IonInput,
    IonButton,
    IonIcon,
    RouterLink,
    IonRouterLink,
    FormsModule,
    IonNote
  ]
})
export class RegistroPage {

  private authService = inject(AuthService);
  private router = inject(Router);

  datos: RegistroUsuarioRequest = { nombre: '', contraseña: '' };
  error = signal('');
  entrando = signal(false);

  entrar(){
    this.entrando.set(true);
    this.error.set('');
    console.log('REGISTRANDO', this.datos);

    this.authService.registro(this.datos).subscribe({
      next: () => {
        console.log('REGISTRO OK');
        this.entrando.set(false);
        this.router.navigateByUrl('/registro-confirmacion', { replaceUrl: true });

      },

      error: err => {
        console.log('REGISTRO ERROR', err);
        this.entrando.set(false);
        this.error.set(err.error?.detail ?? 'No se ha podido crear la cuenta');

      }
    })

  }

}
