import { Component } from '@angular/core';
import { signal } from '@angular/core';
import { DbService } from '../../services/db.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reservas',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './reservas.html'
})
export class ReservasComponent {

  reservas = signal<any[]>([]);
  paquetes = signal<any[]>([]);
  personal = signal<any[]>([]);

  nuevo: any = {};
  editando = false;

  constructor(private db: DbService) {}

  ngOnInit() {
    const intervalo = setInterval(() => {
      if (this.db.db) {
        this.cargarTodo();
        clearInterval(intervalo);
      }
    }, 200);
  }

  cargarTodo() {
    this.cargarReservas();
    this.cargarPaquetes();
    this.cargarPersonal();
  }

  cargarReservas() {
    const tx = this.db.db.transaction('reservas', 'readonly');
    const store = tx.objectStore('reservas');
    const request = store.getAll();

    request.onsuccess = () => {
      this.reservas.set(request.result);
    };
  }

  cargarPaquetes() {
    const tx = this.db.db.transaction('paquetes', 'readonly');
    const store = tx.objectStore('paquetes');
    const request = store.getAll();

    request.onsuccess = () => {
      this.paquetes.set(request.result);
    };
  }

  cargarPersonal() {
    const tx = this.db.db.transaction('personal', 'readonly');
    const store = tx.objectStore('personal');
    const request = store.getAll();

    request.onsuccess = () => {
      this.personal.set(request.result);
    };
  }

  agregar() {
    if (!this.db.db) return;

    if (
      !this.nuevo.nombre ||
      !this.nuevo.apellidos ||
      !this.nuevo.edad ||
      !this.nuevo.nacionalidad ||
      !this.nuevo.ci_pasaporte ||
      !this.nuevo.id_paquete ||
      !this.nuevo.id_personal
    ) {
      alert('Todos los campos son obligatorios');
      return;
    }

    const tx = this.db.db.transaction('reservas', 'readwrite');
    const store = tx.objectStore('reservas');

    if (this.editando) {
      store.put(this.nuevo);
      this.editando = false;
    } else {
      store.add(this.nuevo);
    }

    this.nuevo = {};
    this.cargarReservas();
  }

  editar(r: any) {
    this.nuevo = { ...r };
    this.editando = true;
  }

  eliminar(id: number) {
    const tx = this.db.db.transaction('reservas', 'readwrite');
    const store = tx.objectStore('reservas');

    store.delete(id);
    this.cargarReservas();
  }

  getNombrePaquete(id: number) {
    return this.paquetes().find(p => p.id == id)?.nombre_paquete || '';
  }

  getNombrePersonal(id: number) {
    const p = this.personal().find(p => p.id == id);
    return p ? p.nombre + ' ' + p.apellidos : '';
  }
}