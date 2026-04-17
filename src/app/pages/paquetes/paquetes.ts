import { Component } from '@angular/core';
import { signal } from '@angular/core';
import { DbService } from '../../services/db.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-paquetes',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './paquetes.html'
})
export class PaquetesComponent {

  paquetes = signal<any[]>([]);
  nuevo: any = {};
  editando = false;

  constructor(private db: DbService) {}

  ngOnInit() {
    const intervalo = setInterval(() => {
      if (this.db.db) {
        this.cargar();
        clearInterval(intervalo);
      }
    }, 200);
  }

  cargar() {
    if (!this.db.db) return;

    const tx = this.db.db.transaction('paquetes', 'readonly');
    const store = tx.objectStore('paquetes');
    const request = store.getAll();

    request.onsuccess = () => {
      this.paquetes.set(request.result);
    };
  }

  agregar() {
    if (!this.db.db) return;

    if (
      !this.nuevo.nombre_paquete ||
      !this.nuevo.duracion_dias ||
      !this.nuevo.precio_persona ||
      !this.nuevo.tipo
    ) {
      alert('Todos los campos son obligatorios');
      return;
    }

    const tx = this.db.db.transaction('paquetes', 'readwrite');
    const store = tx.objectStore('paquetes');

    if (this.editando) {
      store.put(this.nuevo);
      this.editando = false;
    } else {
      store.add(this.nuevo);
    }

    this.nuevo = {};
    this.cargar();
}

  editar(p: any) {
    this.nuevo = { ...p };
    this.editando = true;
  }

  eliminar(id: number) {
    if (!this.db.db) return;

    const tx = this.db.db.transaction('paquetes', 'readwrite');
    const store = tx.objectStore('paquetes');

    store.delete(id);
    this.cargar();
  }
}