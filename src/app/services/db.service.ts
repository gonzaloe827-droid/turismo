import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DbService {
  db!: IDBDatabase;
  constructor() {
    if (typeof window !== 'undefined' && 'indexedDB' in window) {
      this.initDB();
    }
  }

  initDB() {
    const request = indexedDB.open('TurismoDB', 1);

    request.onupgradeneeded = (event: any) => {
      this.db = event.target.result;

      this.db.createObjectStore('paquetes', {
        keyPath: 'id',
        autoIncrement: true
      });
      this.db.createObjectStore('personal', {
        keyPath: 'id',
        autoIncrement: true
      });
      this.db.createObjectStore('reservas', {
        keyPath: 'id',
        autoIncrement: true
});
    };

    request.onsuccess = (event: any) => {
      this.db = event.target.result;
    };
  }
}