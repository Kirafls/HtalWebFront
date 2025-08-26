import { Component, OnInit } from '@angular/core';
import { NuserService } from 'src/app/services/nuser.service';

@Component({
  selector: 'app-reporteshistorial',
  templateUrl: './reporteshistorial.component.html',
  styleUrls: ['./reporteshistorial.component.css']
})
export class ReporteshistorialComponent implements OnInit {
    reportes: any[] = [];            // Array de reportes activos
    reporteSeleccionado: any = null; // Reporte seleccionado para detalles
  
    constructor(private reportesService: NuserService) { }
  
    ngOnInit(): void {
      this.cargarReportes();
    }
  
    // Cargar reportes activos desde el servicio
    cargarReportes(): void {
      this.reportesService.getHistorialReportes().subscribe(
        (data) => {
          console.log('Reportes Cerrados:', data);
          this.reportes = data; // Guardamos los datos para mostrar en la tabla
        },
        (error) => {
          console.error('Error al cargar reportes cerrados:', error);
        }
      );
    }
  
    // Seleccionar un reporte para mostrar detalles
    seleccionarReporte(rep: any) {
      this.reporteSeleccionado = { ...rep };
  
      // Validar que el campo solucion esté vacío al cargar
      if (!this.reporteSeleccionado.solucion) {
        this.reporteSeleccionado.solucion = '';
      }
    }
  
    // Guardar solución del reporte
  
    // Funciones auxiliares para mostrar estado
    getEstadoTexto(estado: number): string {
      return estado === 1 ? 'Abierto' : 'Cerrado';
    }
  
    // Funciones auxiliares para mostrar tipo de reporte
    getTipoReporteTexto(tipo: number): string {
      switch (tipo) {
        case 0: return 'Sin reporte';
        case 1: return 'Otro';
        case 2: return 'Extravio o pérdida';
        case 3: return 'Falla o daño';
        case 4: return 'Mantenimiento o reparación';
        default: return 'Desconocido';
      }
    }
    getTotalCerrados(): number {
    return this.reportes.filter(r => r.estado === 0).length;
    }
  
    getCerradosPorTipo(tipo: number): number {
      return this.reportes.filter(r => r.estado === 0 && r.tipo_reporte === tipo).length;
    }
  
}
