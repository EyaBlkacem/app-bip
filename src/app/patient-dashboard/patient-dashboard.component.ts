import { Component, OnInit, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { FormsModule } from '@angular/forms';
import { ThemeService } from '../services/theme.service';

@Component({
  selector: 'app-patient-dashboard',
  standalone: true,
  imports: [CommonModule, RouterModule, FormsModule],
  templateUrl: './patient-dashboard.component.html',
  styleUrls: ['./patient-dashboard.component.scss']
})
export class PatientDashboardComponent implements OnInit {

  activeTab = signal<string>('dashboard');
  activeChatTab = signal<string>('chatbot');
  showNotifPanel = signal<boolean>(false);
  showProfileMenu = signal<boolean>(false);
  chatInput = signal<string>('');
  newMessage = '';

  patient = {
    name: 'Amira Bensalem',
    age: 28,
    id: 'PAT-2024-0047',
    avatar: 'AB',
    therapist: 'Dr. Karim Mansouri',
    nextAppointment: '14 Avril 2026, 10h30',
    phase: 'Stabilisation',
    riskLevel: 'Modéré'
  };

  notifications = [
    { id: 1, type: 'alert', title: 'Humeur basse détectée', desc: 'Votre score d\'humeur des 3 derniers jours est en baisse.', time: 'Il y a 2h', read: false },
    { id: 2, type: 'info', title: 'Questionnaire disponible', desc: 'Le questionnaire hebdomadaire PHQ-9 est prêt à remplir.', time: 'Il y a 5h', read: false },
    { id: 3, type: 'appointment', title: 'Rappel de rendez-vous', desc: 'Consultation avec Dr. Mansouri demain à 10h30.', time: 'Il y a 1j', read: true },
    { id: 4, type: 'tip', title: 'Conseil bien-être', desc: 'Pensez à votre routine de sommeil ce soir. Couchez-vous avant 23h.', time: 'Il y a 1j', read: true }
  ];

  unreadCount = this.notifications.filter(n => !n.read).length;

  moodData = [
    { day: 'Lun', score: 6, label: 'Lundi' },
    { day: 'Mar', score: 4, label: 'Mardi' },
    { day: 'Mer', score: 7, label: 'Mercredi' },
    { day: 'Jeu', score: 5, label: 'Jeudi' },
    { day: 'Ven', score: 3, label: 'Vendredi' },
    { day: 'Sam', score: 6, label: 'Samedi' },
    { day: 'Dim', score: 8, label: 'Dimanche' }
  ];

  sleepData = [
    { day: 'Lun', hours: 6.5, quality: 'moyen' },
    { day: 'Mar', hours: 5.0, quality: 'mauvais' },
    { day: 'Mer', hours: 7.5, quality: 'bon' },
    { day: 'Jeu', hours: 6.0, quality: 'moyen' },
    { day: 'Ven', hours: 4.5, quality: 'mauvais' },
    { day: 'Sam', hours: 8.0, quality: 'bon' },
    { day: 'Dim', hours: 7.0, quality: 'bon' }
  ];

  episodes = [
    { date: '02 Avr 2026', type: 'Dépressif', duration: '3 jours', severity: 'Modéré', status: 'Résolu' },
    { date: '18 Mar 2026', type: 'Hypomaniaque', duration: '2 jours', severity: 'Léger', status: 'Résolu' },
    { date: '05 Mar 2026', type: 'Dépressif', duration: '5 jours', severity: 'Sévère', status: 'Résolu' },
    { date: '20 Fév 2026', type: 'Mixte', duration: '4 jours', severity: 'Modéré', status: 'Résolu' }
  ];

  questionnaires = [
    { name: 'PHQ-9 — Dépression', status: 'En attente', dueDate: 'Aujourd\'hui', score: null, lastFilled: '01 Avr 2026' },
    { name: 'YMRS — Manie', status: 'Complété', dueDate: '07 Avr 2026', score: 8, lastFilled: '07 Avr 2026' },
    { name: 'MDQ — Humeur', status: 'Complété', dueDate: '31 Mar 2026', score: 12, lastFilled: '31 Mar 2026' },
    { name: 'ISI — Sommeil', status: 'En attente', dueDate: 'Demain', score: null, lastFilled: '24 Mar 2026' }
  ];

  appointments = [
    { date: '14 Avr 2026', time: '10h30', doctor: 'Dr. Karim Mansouri', type: 'Consultation', mode: 'Vidéo', status: 'Confirmé' },
    { date: '28 Avr 2026', time: '14h00', doctor: 'Dr. Karim Mansouri', type: 'Suivi', mode: 'Présentiel', status: 'Planifié' },
    { date: '12 Mai 2026', time: '11h00', doctor: 'Dr. Karim Mansouri', type: 'Bilan mensuel', mode: 'Vidéo', status: 'Planifié' }
  ];

  chatMessages = [
    { sender: 'bot', text: 'Bonjour Amira ! Je suis votre assistant BD-DETECT. Comment vous sentez-vous aujourd\'hui ?', time: '09:00' },
    { sender: 'user', text: 'Pas très bien, j\'ai du mal à dormir depuis 3 jours.', time: '09:02' },
    { sender: 'bot', text: 'Je suis désolé d\'entendre cela. Des troubles du sommeil répétés peuvent influencer votre humeur. Avez-vous essayé de maintenir une heure de coucher régulière ? Je recommande aussi d\'en parler à Dr. Mansouri lors de votre prochain rendez-vous.', time: '09:02' }
  ];

  tips = [
    { icon: '🌙', title: 'Hygiène du sommeil', text: 'Couchez-vous à heure fixe, évitez les écrans 1h avant le coucher.' },
    { icon: '🧘', title: 'Respiration 4-7-8', text: 'Inspirez 4s, retenez 7s, expirez 8s. Répétez 3 fois pour calmer l\'anxiété.' },
    { icon: '🚶', title: 'Marche quotidienne', text: '20 minutes de marche par jour améliorent significativement l\'humeur.' },
    { icon: '📓', title: 'Journal émotionnel', text: 'Notez 3 émotions ressenties aujourd\'hui et leur déclencheur.' }
  ];

  // Active questionnaire form
  activeQuestionnaire: any = null;
  phq9Questions = [
    'Peu d\'intérêt ou de plaisir à faire les choses',
    'Se sentir triste, déprimé(e) ou sans espoir',
    'Difficultés à s\'endormir ou à dormir',
    'Se sentir fatigué(e) ou manquer d\'énergie',
    'Peu d\'appétit ou manger trop',
    'Se sentir nul(le) ou coupable',
    'Difficultés à se concentrer',
    'Bouger ou parler trop lentement / agitation',
    'Pensées suicidaires'
  ];
  phq9Answers: number[] = new Array(9).fill(-1);

  constructor(public theme: ThemeService) {}

  ngOnInit() {
    this.theme.init();
  }

  setTab(tab: string) {
    this.activeTab.set(tab);
  }

  toggleNotifPanel() {
    this.showNotifPanel.set(!this.showNotifPanel());
    if (this.showNotifPanel()) this.showProfileMenu.set(false);
  }

  toggleProfileMenu() {
    this.showProfileMenu.set(!this.showProfileMenu());
    if (this.showProfileMenu()) this.showNotifPanel.set(false);
  }

  markAllRead() {
    this.notifications.forEach(n => n.read = true);
    this.unreadCount = 0;
  }

  getMoodColor(score: number): string {
    if (score >= 7) return '#22c55e';
    if (score >= 5) return '#f59e0b';
    return '#ef4444';
  }

  getMoodHeight(score: number): string {
    return `${(score / 10) * 100}%`;
  }

  getSleepColor(quality: string): string {
    if (quality === 'bon') return '#6d4fc2';
    if (quality === 'moyen') return '#f59e0b';
    return '#ef4444';
  }

  getSleepHeight(hours: number): string {
    return `${(hours / 10) * 100}%`;
  }

  getEpisodeClass(type: string): string {
    if (type.includes('Dép')) return 'episode-dep';
    if (type.includes('Manie') || type.includes('Hypo')) return 'episode-man';
    return 'episode-mix';
  }

  getSeverityClass(sev: string): string {
    if (sev === 'Sévère') return 'sev-high';
    if (sev === 'Modéré') return 'sev-med';
    return 'sev-low';
  }

  openQuestionnaire(q: any) {
    if (q.status === 'En attente') {
      this.activeQuestionnaire = q;
      this.phq9Answers = new Array(9).fill(-1);
    }
  }

  setAnswer(idx: number, val: number) {
    this.phq9Answers[idx] = val;
  }

  submitQuestionnaire() {
    const total = this.phq9Answers.reduce((a, b) => a + (b >= 0 ? b : 0), 0);
    if (this.activeQuestionnaire) {
      this.activeQuestionnaire.status = 'Complété';
      this.activeQuestionnaire.score = total;
      this.activeQuestionnaire.lastFilled = '09 Avr 2026';
    }
    this.activeQuestionnaire = null;
  }

  sendChatMessage() {
    if (!this.newMessage.trim()) return;
    this.chatMessages.push({ sender: 'user', text: this.newMessage, time: '09:10' });
    this.newMessage = '';
    setTimeout(() => {
      this.chatMessages.push({
        sender: 'bot',
        text: 'Je prends note de votre message. N\'hésitez pas à partager plus de détails sur ce que vous ressentez, ou à me poser des questions sur votre plan de soins.',
        time: '09:10'
      });
    }, 800);
  }

  getAvgMood(): number {
    const s = this.moodData.reduce((a, b) => a + b.score, 0);
    return Math.round(s / this.moodData.length * 10) / 10;
  }

  getAvgSleep(): number {
    const s = this.sleepData.reduce((a, b) => a + b.hours, 0);
    return Math.round(s / this.sleepData.length * 10) / 10;
  }
}
