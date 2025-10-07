import { Injectable } from '@angular/core';
import { BehaviorSubject, catchError, map, Observable, of, throwError } from 'rxjs';
import { Task } from './task.model';
import { HttpClient } from '@angular/common/http';

@Injectable({
  providedIn: 'root'
})
export class TaskService {

  private tasksSubject = new BehaviorSubject<Task[]>([]);
  tasks$ = this.tasksSubject.asObservable();
  private API_URL = 'https://jsonplaceholder.typicode.com/todos';

  constructor(private http: HttpClient) {}

  fetchTasks(): Observable<Task[]> {
    return this.http.get<Task[]>(this.API_URL).pipe(
      map(tasks => {
        this.tasksSubject.next(tasks); // update BehaviorSubject with fetched tasks
        return tasks;
      }),
      catchError(err => {
        console.error(err);
        return throwError(() => err);
      })
    );
  }

  getTaskById(id: string | number): Observable<Task> {
    return this.http.get<Task>(`${this.API_URL}/${id}`).pipe(
      catchError(err => {
        console.error(err);
        return throwError(() => err);
      })
    );
  }

  addTask(task: Task) {
  const current = this.tasksSubject.value;
    this.tasksSubject.next([...current, task]);
    console.log(this.tasksSubject.value)

  }
  
}
