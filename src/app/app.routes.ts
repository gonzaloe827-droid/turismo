import { Routes } from '@angular/router';
import { PaquetesComponent } from './pages/paquetes/paquetes';
import { PersonalComponent } from './pages/personal/personal';
import { ReservasComponent } from './pages/reservas/reservas';

export const routes: Routes = [
  { path: '', redirectTo: 'paquetes', pathMatch: 'full' },
  { path: 'paquetes', component: PaquetesComponent },
  { path: 'personal', component: PersonalComponent },
  { path: 'reservas', component: ReservasComponent }
];