import { Component } from '@angular/core';
import { signal } from '@angular/core';
import { DbService } from '../../services/db.service';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-personal',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './personal.html'
})
export class PersonalComponent {

  personal = signal<any[]>([]);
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
      !this.nuevo.ci ||
      !this.nuevo.celular ||
      !this.nuevo.rol
    ) {
      alert('Todos los campos son obligatorios');
      return;
    }

    const tx = this.db.db.transaction('personal', 'readwrite');
    const store = tx.objectStore('personal');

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

    const tx = this.db.db.transaction('personal', 'readwrite');
    const store = tx.objectStore('personal');

    store.delete(id);
    this.cargar();
  }
}