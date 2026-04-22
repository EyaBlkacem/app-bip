import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule, Router } from '@angular/router';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-home',
  standalone: true,
  imports: [CommonModule, RouterModule],
  templateUrl: './home.component.html',
  styleUrls: ['./home.component.scss']
})
export class HomeComponent implements OnInit {

  modules = [
    {
      id: 'MODULE 01 — BEHAVIORAL',
      slug: 'behavioral',
      colorClass: 'card-b',
      title: 'Comportement général',
      description: "Analyse des expressions faciales, signaux audio et mouvements corporels pour détecter les épisodes maniaques et dépressifs.",
      tags: ['Facial AU', 'Prosodie', 'Posture', 'Eye gaze'],
      iconPath: `<circle cx="12" cy="8" r="3.5"/>
        <path d="M5 19c0-3.5 3-6 7-6s7 2.5 7 6" stroke-linecap="round"/>
        <path d="M17 6.5c.8.3 1.5 1 1.5 1.8" stroke-linecap="round"/>`
    },
    {
      id: 'MODULE 02 — NEUROLOGICAL',
      slug: 'brain',
      colorClass: 'card-n',
      title: 'Comportement cérébral (IRM)',
      description: "Étude de l'activité cérébrale par imagerie IRM fonctionnelle — cartographie de connectivité et patterns neuronaux.",
      tags: ['fMRI', 'Connectome', 'ROI', 'DTI'],
      iconPath: `<path d="M9 2C6 2 4 4.5 4 7c0 1.4.5 2.6 1.3 3.5C4.5 11.5 4 12.8 4 14.5 4 17.5 6.5 20 10 20h4c3.5 0 6-2.5 6-5.5 0-1.7-.5-3-1.3-4C19.5 9.6 20 8.4 20 7c0-2.5-2-5-5-5" stroke-linecap="round"/>
        <path d="M12 7v4M10 9h4" stroke-linecap="round"/>`
    },
    {
      id: 'MODULE 03 — PHYSIOLOGICAL',
      slug: 'physiological',
      colorClass: 'card-p',
      title: 'Comportement physiologique',
      description: "Surveillance continue de la fréquence cardiaque, cycles du sommeil, conductance cutanée et autres biosignaux cliniques.",
      tags: ['HRV', 'Sommeil', 'EDA', 'Température'],
      iconPath: `<polyline points="2 12 5 12 7 6 9 18 11 10 13 14 15 12 22 12" stroke-linecap="round" stroke-linejoin="round"/>`
    }
  ];

  metrics = [
    { value: '3',    label: 'modalités intégrées' },
    { value: '87%',  label: 'précision du modèle' },
    { value: '12',   label: 'features / modalité' },
    { value: 'F1 .84', label: 'score de détection' }
  ];

  pipelineSteps = [
    { num: 'STEP 01', name: 'Collecte',       sub: 'Données cliniques' },
    { num: 'STEP 02', name: 'Prétraitement',  sub: 'Normalisation' },
    { num: 'STEP 03', name: 'Extraction',     sub: 'Feature engineering' },
    { num: 'STEP 04', name: 'Fusion',         sub: 'Late / early fusion' },
    { num: 'STEP 05', name: 'Prédiction',     sub: 'Classification BD' }
  ];

  constructor(public theme: ThemeService, private router: Router) {}

  ngOnInit() {
    this.theme.init();
  }

  goToModule(slug: string) {
    this.router.navigate(['/study', slug]);
  }

  newSession() {
    this.router.navigate(['/session', 'new']);
  }
}
