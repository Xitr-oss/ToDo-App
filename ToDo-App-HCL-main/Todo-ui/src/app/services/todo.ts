import { Injectable, inject, signal } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Todo } from '../Models/todo.model';

@Injectable({ providedIn: 'root' })
export class TodoService {
  private http = inject(HttpClient);
  private readonly apiUrl = 'https://localhost:7268/api/tasks';

  // Components read this signal in an effect to know when to reload todos.
  private refreshCounter = signal(0);
  readonly refresh$ = this.refreshCounter.asReadonly();

  getAll() {
    return this.http.get<Todo[]>(this.apiUrl);
  }

  getById(id: number) {
    return this.http.get<Todo>(`${this.apiUrl}/${id}`);
  }

  create(todoData: { title: string; description?: string }) {
    return this.http.post<Todo>(this.apiUrl, todoData);
  }

  update(id: number, todoData: { title: string; description?: string; isCompleted: boolean }) {
    return this.http.put<Todo>(`${this.apiUrl}/${id}`, todoData);
  }

  toggleStatus(id: number, isCompleted: boolean) {
    return this.http.patch<Todo>(`${this.apiUrl}/${id}/status`, { isCompleted });
  }

  delete(id: number) {
    return this.http.delete(`${this.apiUrl}/${id}`);
  }
  
  triggerRefresh() {
    this.refreshCounter.set(this.refreshCounter() + 1);
  }
}