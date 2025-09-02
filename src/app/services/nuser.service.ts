import { HttpClient } from '@angular/common/http';
import { Injectable } from '@angular/core';
import { Observable } from 'rxjs';

@Injectable({
  providedIn: 'root'
})
export class NuserService {
  private bduser= 'http://localhost:3000';
  constructor(private http: HttpClient) { }

  //Toma los usuarios desde el back, esta funcion tambien puede ser usada para buscar usuario
  getUsuarios(cadena: string, numemp: string): Observable<any> {
    return this.http.post(`${this.bduser}/data/usuarios`, { cadena, numemp });
  }

  modificarUser(numemp: string, nombre: string, turno: number, estado: number, permiso: number): Observable<any> {
    return this.http.post(`${this.bduser}/data/modificar`, { numemp, nombre, turno, estado, permiso });
  }

  getReportesActivos(): Observable<any> {
    return this.http.get(`${this.bduser}/data/reportes`);
  }

  cerrarReporte(id_reporte: string, solucion: string, id_htal: string): Observable<any> {
    return this.http.post(`${this.bduser}/data/cerrarReporte`, { id_reporte, solucion, id_htal });
  }

  getHistorialReportes(): Observable<any> {
    return this.http.get(`${this.bduser}/data/historialReportes`);
  }

  getReportesMensuales(): Observable<any> {
    return this.http.get(`${this.bduser}/data/reportesMensuales`);
  }

  getRegistrosPorDia(): Observable<any> {
    return this.http.get(`${this.bduser}/data/htalxdia`);
  }

  getMasUsados(): Observable<any> {
    return this.http.get(`${this.bduser}/data/masusados`);
  }

}
