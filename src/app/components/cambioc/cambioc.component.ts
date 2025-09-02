import { Component } from '@angular/core';
import { Router } from '@angular/router';
import { LoginService } from 'src/app/services/login.service';

@Component({
  selector: 'app-cambioc',
  templateUrl: './cambioc.component.html',
  styleUrls: ['./cambioc.component.css']
})
export class CambiocComponent {
    username: string = '';
password: string = '';
newPassword: string = '';
confirmPassword: string = '';
errorMessage: string = '';
bandera: boolean = false;

constructor(private authService: LoginService, private router: Router) {}

login() {
  this.errorMessage = '';

  this.authService.login({ numemp: this.username, contrasena: this.password })
    .subscribe({
      next: (response: any) => {
        if (response?.token && response?.usuario) {
          console.log('Login exitoso:', response.usuario);          
          this.bandera = true; // activa la pantalla de cambio de contraseña
        } else {
          this.errorMessage = 'Estructura de respuesta inválida';
          console.error('Estructura de respuesta incorrecta:', response);
        }
      },
      error: (err) => {
        console.error('Error en el login:', err);
        this.errorMessage = err.error?.message || 'Error al conectar con el servidor';
        alert(`Error: ${this.errorMessage}`);
      }
    });
}

cambiocontrasena() {
  if (this.newPassword !== this.confirmPassword) {
    alert('❌ Las contraseñas no coinciden');
    return;
  }

  // Llamada a tu servicio para cambiar contraseña
  this.authService.cambiarContrasena(this.username,  this.newPassword )
    .subscribe({
      next: (res) => { alert('✅ Contraseña cambiada correctamente');
        this.router.navigate(['/inicio']);

       },
      error: (err) => { alert('❌  Error al cambiar contraseña'); }
    });
}
}
