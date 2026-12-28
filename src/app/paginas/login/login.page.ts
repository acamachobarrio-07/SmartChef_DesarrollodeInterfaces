import {Component, inject, signal} from '@angular/core';
import {Router, RouterLink} from '@angular/router';


import {
  IonContent,
  IonInput,
  IonButton,
  IonIcon,
  IonRouterLink, IonNote
} from '@ionic/angular';

import { SesionService } from '../../servicios/sesion.service';
import {LoginRequest} from "../../modelos/auth";
import {AuthService} from "../../servicios/auth.service";
import {FormsModule} from "@angular/forms";

@Component({
  selector: 'app-login',
  templateUrl: './login.page.html',
  styleUrls: ['./login.page.scss'],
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
export class LoginPage {
  private authService = inject(AuthService);
  private router = inject(Router);
  private sesion = inject(SesionService);

  datos: LoginRequest = { nombre: '', contraseña: '' };
  error = signal('');
  entrando = signal(false);

  entrar() {
    this.entrando.set(true);
    this.error.set('');

    this.authService.login(this.datos).subscribe({
      next: respuesta => {
        this.authService.guardarToken(respuesta.token);
        this.sesion.iniciarSesion();
        this.entrando.set(false);
        const destino = this.authService.tieneRol('CHEF') ? '/inicio-chef' : '/app/inicio-login';
        this.router.navigateByUrl(destino, { replaceUrl: true });
        console.log(this.datos);
        console.log(respuesta.token);

      },
      error: () => {
        this.entrando.set(false);
        this.error.set('Usuario o contraseña incorrectos');
        console.error()
      }
    });
  }
}
