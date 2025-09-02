import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, throwError ,BehaviorSubject } from 'rxjs';
import { catchError, tap } from 'rxjs/operators';
import { Router } from '@angular/router';

@Injectable({
  providedIn: 'root'
})
export class LoginService { 
  private apiUrl = 'http://localhost:3000';

  // 🔹 Subject reactivo para el nombre del usuario
  private usernameSubject = new BehaviorSubject<string>(localStorage.getItem('username') || '');
  public username$ = this.usernameSubject.asObservable();

  constructor(private http: HttpClient, private router: Router) {}

  login(credentials: { numemp: string; contrasena: string }): Observable<any> {
    return this.http.post(`${this.apiUrl}/login`, credentials).pipe(
      tap((response: any) => {
        this.saveUserData(
          response.token,
          response.usuario.userLevel,
          response.usuario.nombre,
          credentials.numemp.toUpperCase()
        );
      }),
      catchError((error) => {
        console.error('❌ Error en el login:', error);

        if (error.status === 401) {
          alert("⚠️ Credenciales incorrectas, o no tiene los permisos necesarios. Verifique su número de empleado y contraseña.");
        } 
        return throwError(() => error);
      })
    );
  }

  saveUserData(token: string, userLevel: number, username: string, numemp: string): void {
    localStorage.setItem('token', token);
    localStorage.setItem('userLevel', userLevel.toString());
    localStorage.setItem('username', username);
    localStorage.setItem('numemp', numemp);

    // 🔹 Avisar a todos los que estén suscritos (ej. navbar)
    this.usernameSubject.next(username);
  }

  getToken(): string | null {
    return localStorage.getItem('token');
  }

  getUserLevel(): number {
    const level = localStorage.getItem('userLevel');
    return level ? parseInt(level) : 2; // 2 = block por defecto
  }

  getUsername(): string | null {
    return localStorage.getItem('username');
  }

  logout(): void {
    localStorage.removeItem('token');
    localStorage.removeItem('userLevel');
    localStorage.removeItem('username');
    localStorage.removeItem('numemp');

    // 🔹 Avisar que ya no hay usuario
    this.usernameSubject.next('');
    
    this.router.navigate(['/login']);
  }

  isAuthenticated(): boolean {
    const authenticated = this.getToken() !== null && this.getUserLevel() !== 2; // 2 = bloqueado
    return authenticated;
  }

  isAdmin(): boolean {
    return this.getUserLevel() === 0; // 0 = Admin
  }

  isSeller(): boolean {
    return this.getUserLevel() === 1; // 1 = Seller
  }

  isBlocked(): boolean {
    return this.getUserLevel() === 2; // 2 = Block
  }

  removeToken(): void {
    localStorage.removeItem('token');
  }

  getUserResumen(): any {
    const token = this.getToken();
    const userLevel = this.getUserLevel();
    const username = this.getUsername();
    
    const summary = {
      isAuthenticated: this.isAuthenticated(),
      isAdmin: this.isAdmin(),
      isSeller: this.isSeller(),
      isBlocked: this.isBlocked(),
      userData: {
        userLevel: userLevel,
        userLevelDescription: this.getUserLevelDescription(userLevel),
        username: username || 'No disponible'
      },
      status: this.getUserStatus()
    };
    
    console.log('📋 Resumen del usuario:', summary);
    return summary;
  }

  private getUserLevelDescription(level: number): string {
    switch(level) {
      case 0: return 'Administrador';
      case 1: return 'Vendedor';
      case 2: return 'Bloqueado';
      default: return 'Desconocido';
    }
  }

  getUserStatus(): string {
    if (!this.isAuthenticated()) return 'No autenticado';
    if (this.isBlocked()) return 'Usuario bloqueado';
    if (this.isAdmin()) return 'Administrador autenticado';
    if (this.isSeller()) return 'Vendedor autenticado';
    return 'Usuario autenticado';
  }

  printUserResumen(): void {
    const resumen = this.getUserResumen();/*
    console.log('👤 RESUMEN DEL USUARIO 👤');
    console.log('──────────────────────────');
    console.log(`✅ Autenticado: ${resumen.isAuthenticated ? 'Sí' : 'No'}`);
    console.log(`🛠️ Administrador: ${resumen.isAdmin ? 'Sí' : 'No'}`);
    console.log(`💼 Vendedor: ${resumen.isSeller ? 'Sí' : 'No'}`);
    console.log(`⛔ Bloqueado: ${resumen.isBlocked ? 'Sí' : 'No'}`);
    console.log('──────────────────────────');
    console.log(`📊 Nivel: ${resumen.userData.userLevel} (${resumen.userData.userLevelDescription})`);
    console.log(`👤 Nombre: ${resumen.userData.username}`);
    console.log(`📋 Estado: ${resumen.status}`);
    console.log('──────────────────────────');*/
    console.log(`✅ Autenticado: ${resumen.isAuthenticated ? 'Sí' : 'No'}`);
  }

  getQuickStatus(): string {
    if (!this.getToken()) return '❌ Sin token - No autenticado';
    const level = this.getUserLevel();
    const name = this.getUsername();
    return `${this.isAuthenticated() ? '✅' : '❌'} ${name || 'Usuario'} - Nivel ${level}`;
  }

  cambiarContrasena(numemp: string, nuevaContrasena: string): Observable<any> {
    return this.http.post(`${this.apiUrl}/data/cambioc`, { numemp, nuevaContrasena });
  }
}