import { Component, OnInit } from '@angular/core';
import { NuserService } from 'src/app/services/nuser.service';

// Define the usuario interface if not already imported
interface usuario {
  // Add properties as per your actual usuario structure
  num_emp: string;
  nombre: string;
  turno: number;
  estado: number;
  tipo_cuenta: number; 
  // Add other fields as needed
}

@Component({
  selector: 'app-cuentas',
  templateUrl: './cuentas.component.html',
  styleUrls: ['./cuentas.component.css']
})
export class CuentasComponent implements OnInit {
  users: usuario[] = [];
  filtro: string = '';
  seleccionado: usuario | null = null;

  constructor(private usuarios: NuserService) {}

  ngOnInit(): void {
    this.cargarEmpleados();
  }

  cargarEmpleados() {
    this.usuarios.getUsuarios("",localStorage.getItem('numemp')?? "").subscribe({
      next: (data) => {
        this.users = data;
        console.log('Empleados cargados:', this.users);
      },
      error: (err) => {
        console.error('Error al cargar empleados', err);
      }
    });
  }

  getTurnoTexto(turno: number): string {
    switch (turno) {
      case 1: return 'Noche';
      case 2: return 'Mañana';
      case 3: return 'Tarde';
      case 4: return 'Administrativo';
      default: return 'Desconocido';
    }
  }

  getPermisoTexto(permiso: number): string {
    switch (permiso) {
      case 1: return 'Encargado';
      case 0: return 'Administrador';
      default: return 'Desconocido';
    }
  }

  getEstadoTexto(estado: number): string {
    return estado === 1 ? 'Activo' : 'Bloqueado';
  }

  // Filtro de búsqueda
  get usuariosFiltrados(): usuario[] {
    if (!this.filtro.trim()) return this.users;
    return this.users.filter(u =>
      u.num_emp.toLowerCase().includes(this.filtro.toLowerCase()) ||
      u.nombre.toLowerCase().includes(this.filtro.toLowerCase())
    );
  }

  // Seleccionar fila
  seleccionar(emp: usuario) {
    // Creamos copia para no modificar directo la lista
    this.seleccionado = { ...emp };
  }
 modificarEmpleado() {
  if (!this.seleccionado) {
    console.warn("No hay empleado seleccionado para modificar.");
    return;
  }

  // 🔹 Confirmación previa
  const confirmar = confirm(`¿Seguro que deseas modificar al empleado ${this.seleccionado.nombre}?`);
  if (!confirmar) return;

  this.usuarios.modificarUser(
    this.seleccionado.num_emp,
    this.seleccionado.nombre.toUpperCase(),
    this.seleccionado.turno,
    this.seleccionado.estado,
    this.seleccionado.tipo_cuenta
  ).subscribe({
    next: (resp) => {
      console.log("Empleado modificado correctamente", resp);

      // 🔹 Mostrar mensaje de éxito
      alert("✅ El empleado fue modificado correctamente.");

      // 🔹 Refrescar lista desde el backend
      this.cargarEmpleados();

      // Limpiamos la selección
      this.seleccionado = null;
    },
    error: (err) => {
      console.error("Error al modificar empleado", err);
      alert("❌ Ocurrió un error al modificar el empleado.");
    }
    });
  }
}
