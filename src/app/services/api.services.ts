import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../../environments/environment';

// ── Appointments ────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class AppointmentsService {
  private url = `${environment.apiUrl}/appointments`;
  constructor(private http: HttpClient) {}

  getAll()          { return this.http.get<any[]>(this.url); }
  getOne(id: number){ return this.http.get<any>(`${this.url}/${id}`); }
  create(data: any) { return this.http.post<any>(this.url, data); }
  update(id: number, data: any) { return this.http.put<any>(`${this.url}/${id}`, data); }
  delete(id: number){ return this.http.delete<any>(`${this.url}/${id}`); }
}

// ── Assessments ─────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class AssessmentsService {
  private url = `${environment.apiUrl}/assessments`;
  constructor(private http: HttpClient) {}

  getAll()          { return this.http.get<any[]>(this.url); }
  getOne(id: number){ return this.http.get<any>(`${this.url}/${id}`); }
  create(data: any) { return this.http.post<any>(this.url, data); }
  delete(id: number){ return this.http.delete<any>(`${this.url}/${id}`); }
}

// ── Consultations ───────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class ConsultationsService {
  private url = `${environment.apiUrl}/consultations`;
  constructor(private http: HttpClient) {}

  getAll()          { return this.http.get<any[]>(this.url); }
  getOne(id: number){ return this.http.get<any>(`${this.url}/${id}`); }
  create(data: any) { return this.http.post<any>(this.url, data); }
  update(id: number, data: any) { return this.http.put<any>(`${this.url}/${id}`, data); }
}

// ── Messages ────────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class MessagesService {
  private url = `${environment.apiUrl}/messages`;
  constructor(private http: HttpClient) {}

  getInbox()              { return this.http.get<any[]>(this.url); }
  getConversation(userId: number) {
    return this.http.get<any[]>(`${this.url}/conversation/${userId}`);
  }
  getUnreadCount()        { return this.http.get<{ count: number }>(`${this.url}/unread-count`); }
  send(receiverId: number, content: string) {
    return this.http.post<any>(this.url, { receiver_id: receiverId, content });
  }
}

// ── Reports ─────────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class ReportsService {
  private url = `${environment.apiUrl}/reports`;
  constructor(private http: HttpClient) {}

  getAll()          { return this.http.get<any[]>(this.url); }
  getOne(id: number){ return this.http.get<any>(`${this.url}/${id}`); }
  create(data: any) { return this.http.post<any>(this.url, data); }
  delete(id: number){ return this.http.delete<any>(`${this.url}/${id}`); }
}

// ── Mood Logs ───────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class MoodLogsService {
  private url = `${environment.apiUrl}/mood-logs`;
  constructor(private http: HttpClient) {}

  getAll(patientId?: number) {
    const params = patientId ? `?patient_id=${patientId}` : '';
    return this.http.get<any[]>(`${this.url}${params}`);
  }
  create(data: any) { return this.http.post<any>(this.url, data); }
}

// ── Users ───────────────────────────────────────────────────────
@Injectable({ providedIn: 'root' })
export class UsersService {
  private url = `${environment.apiUrl}/users`;
  constructor(private http: HttpClient) {}

  getAll(role?: string) {
    const params = role ? `?role=${role}` : '';
    return this.http.get<any[]>(`${this.url}${params}`);
  }
  getOne(id: number)    { return this.http.get<any>(`${this.url}/${id}`); }
  update(id: number, data: any) { return this.http.put<any>(`${this.url}/${id}`, data); }
  delete(id: number)    { return this.http.delete<any>(`${this.url}/${id}`); }
}
