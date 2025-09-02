import { Component } from '@angular/core';
import { ChartConfiguration, ChartType } from 'chart.js';
import { NuserService } from 'src/app/services/nuser.service';

@Component({
  selector: 'app-estadisticas',
  templateUrl: './estadisticas.component.html',
  styleUrls: ['./estadisticas.component.css']
})
export class EstadisticasComponent {
// Gráfica 1: reportes cerrados
  public reportesChartType: ChartType = 'bar';
  public reportesChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [{ data: [], label: 'Reportes cerrados', backgroundColor: '#4CAF50' }]
  };
  public chartOptions: ChartConfiguration['options'] = { responsive: true };

  // Gráfica 2: herramentales por día
  public herramentalesChartType: ChartType = 'line';
  public herramentalesChartData: ChartConfiguration['data'] = {
    labels: [],
    datasets: [{ data: [], label: 'Herramentales usados', borderColor: '#3227d2ff', fill: false }]
  };

  public masUsadosChartType: ChartType = 'bar';
public masUsadosChartData: ChartConfiguration['data'] = {
  labels: [],
  datasets: [
    { 
      data: [], 
      label: 'Más usados', 
      backgroundColor: ['#36A2EB', '#FFCE56'] 
    }
  ]
  };

  constructor(private reportesService: NuserService) {}

  ngOnInit(): void {
    // Datos reportes cerrados
    this.reportesService.getReportesMensuales().subscribe(data => {
      const meses = data.map((d: { mes: any; }) => this.getNombreMes(d.mes));
      const totales = data.map((d: { total: any; }) => d.total);
      this.reportesChartData = {
        labels: meses,
        datasets: [{ data: totales, label: 'Reportes cerrados', backgroundColor: '#4CAF50' }]
      };
    });

    // Datos herramentales por día
  this.reportesService.getRegistrosPorDia().subscribe(data => {
  const dias = data.map((d: { dia: string }) => {
    const fecha = new Date(d.dia);
    const diaStr = fecha.getDate().toString().padStart(2, '0'); // Día
    const mesAbrev = fecha.toLocaleString('es', { month: 'short' }); // Mes abreviado en español
    const anio = fecha.getFullYear();                                        // Año
    return `${diaStr}/${mesAbrev}/${anio}`;
  });

    const totales = data.map((d: { total: number }) => d.total);    

    this.herramentalesChartData = {
     labels: dias,
     datasets: [
       { data: totales, label: 'Herramentales usados', borderColor: '#FF6384', fill: false }
     ]
    };
  });

  this.reportesService.getMasUsados().subscribe(data => {
    const ids = data.map((d: { id_htal: string }) => d.id_htal);
    const totales = data.map((d: { horas_uso: number }) => d.horas_uso);

    this.masUsadosChartData = {
      labels: ids,
      datasets: [
        { 
          data: totales, 
          label: 'Más usados', 
          backgroundColor: ['#FF6384', '#36A2EB', '#FFCE56', '#4CAF50', '#9C27B0'] 
        }
      ]
    };
  });
  }

  private getNombreMes(numero: number): string {
    const nombres = ["Enero","Febrero","Marzo","Abril","Mayo","Junio","Julio","Agosto","Septiembre","Octubre","Noviembre","Diciembre"];
    return nombres[numero - 1] || "N/A";
  }
}
