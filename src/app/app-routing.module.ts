import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { LoginComponent } from './components/login/login.component';
import { AuthGuard } from './guards/auth.guard';
import { InicioComponent } from './components/inicio/inicio.component';
import { CuentasComponent } from './components/cuentas/cuentas.component';
import { ReportesactivosComponent } from './components/reportesactivos/reportesactivos.component';
import { EstadisticasComponent } from './components/estadisticas/estadisticas.component';
import { ReporteshistorialComponent } from './components/reporteshistorial/reporteshistorial.component';
import { CambiocComponent } from './components/cambioc/cambioc.component';


const routes: Routes = [
  { path: 'login', component: LoginComponent },
  { path: 'inicio', component: InicioComponent},
  { path: 'cuentas', component: CuentasComponent, canActivate: [AuthGuard] },
  { path: 'reportes', component: ReportesactivosComponent, canActivate: [AuthGuard] },
  { path: 'estadisticas', component: EstadisticasComponent, canActivate: [AuthGuard] },
  { path: 'reporteshistorial', component: ReporteshistorialComponent, canActivate: [AuthGuard] },
  { path: 'cambiocontrasena', component: CambiocComponent, canActivate: [AuthGuard] },
  { path: '', redirectTo: 'inicio', pathMatch: 'full' }, // Redirige a /login
];

@NgModule({
  imports: [RouterModule.forRoot(routes)],
  exports: [RouterModule],
})
export class AppRoutingModule {}