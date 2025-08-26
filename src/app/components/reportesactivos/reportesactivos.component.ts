import { Component, OnInit } from '@angular/core';
import { NuserService } from 'src/app/services/nuser.service';

@Component({
  selector: 'app-reportesactivos',
  templateUrl: './reportesactivos.component.html',
  styleUrls: ['./reportesactivos.component.css']
})
export class ReportesactivosComponent implements OnInit {

  reportes: any[] = [];            // Array de reportes activos
  reporteSeleccionado: any = null; // Reporte seleccionado para detalles

  constructor(private reportesService: NuserService) { }

  ngOnInit(): void {
    this.cargarReportes();
  }

  // Cargar reportes activos desde el servicio
  cargarReportes(): void {
    this.reportesService.getReportesActivos().subscribe(
      (data) => {
        console.log('Reportes activos:', data);
        this.reportes = data; // Guardamos los datos para mostrar en la tabla
      },
      (error) => {
        console.error('Error al cargar reportes activos:', error);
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
guardarSolucion() {
  if (!this.reporteSeleccionado) return;

  // Validar que el campo solución tenga texto y más de 10 caracteres
  const solucion = this.reporteSeleccionado.solucion?.trim();
  if (solucion.length < 10) {
    alert('⚠️ La solución debe contener al menos 10 caracteres.');
    return;
  }
  //console.log('Guardando solución:', this.reporteSeleccionado.id_reporte, solucion ,this.reporteSeleccionado.id_htal);
  // Llamada al servicio para actualizar en backend
  this.reportesService.cerrarReporte(
    this.reporteSeleccionado.id_reporte,
    solucion // <-- mandamos la solución validada
    , this.reporteSeleccionado.id_htal
  ).subscribe({
    next: (resp) => {
      alert('✅ Solución guardada correctamente');
      this.cargarReportes();           // Refrescar tabla con datos actualizados
      this.reporteSeleccionado = null; // Limpiar selección
    },
    error: (err) => {
      console.error('Error al guardar la solución:', err);
      alert('❌ Error al guardar, intenta de nuevo.');
    }
  });
}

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
  getTotalAbiertos(): number {
  return this.reportes.filter(r => r.estado === 1).length;
}

getAbiertosPorTipo(tipo: number): number {
  return this.reportes.filter(r => r.estado === 1 && r.tipo_reporte === tipo).length;
}


}
