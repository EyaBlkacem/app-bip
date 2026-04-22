import { Routes } from '@angular/router';
import { HomeComponent } from './home/home.component';
import { PatientDashboardComponent } from './patient-dashboard/patient-dashboard.component';

export const routes: Routes = [
  { path: '', component: HomeComponent },
  { path: 'patient', component: PatientDashboardComponent },
  { path: '**', redirectTo: '' }
];
