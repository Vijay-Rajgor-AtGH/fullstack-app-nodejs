import { Injectable, inject } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { environment } from '../environments/environment';

export interface Task {
  id?: number;
  title: string;
}

@Injectable({ providedIn: 'root' })
export class TaskService {
  private http = inject(HttpClient);
  private apiUrl = `${environment.apiUrl}/tasks`;

  getTasks() {
    return this.http.get<Task[]>(this.apiUrl);
  }

  addTask(title: string) {
    return this.http.post<Task>(this.apiUrl, { title });
  }
}
