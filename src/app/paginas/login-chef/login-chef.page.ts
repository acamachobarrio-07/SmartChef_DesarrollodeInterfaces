import { Component, inject, signal } from '@angular/core';
import { Router, RouterLink } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { IonContent } from '@ionic/angular';

import { AuthService } from '../../servicios/auth.service';
import { SesionService } from '../../servicios/sesion.service';
import { LoginRequest } from '../../modelos/auth';

@Component({
  selector: 'app-login-chef',
  templateUrl: './login-chef.page.html',
  styleUrls: ['./login-chef.page.scss'],
  imports: [IonContent, RouterLink, FormsModule]
})
export class LoginChefPage {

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
        this.router.navigateByUrl('/inicio-chef', { replaceUrl: true });
      },
      error: () => {
        this.entrando.set(false);
        this.error.set('Usuario o contraseña incorrectos');
      }
    });
  }

}
