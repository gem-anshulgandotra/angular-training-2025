import { Injectable } from '@angular/core';
import { BehaviorSubject } from 'rxjs';
import { Task } from './task.model';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  
 private tasks: Task[] = [
    { title: 'Learn Angular', description: 'Go through Angular docs', status: 'Pending' },
    { title: 'Build Project', description: 'Start task manager', status: 'In Progress' }
  ];

private tasksSubject = new BehaviorSubject<Task[]>([...this.tasks]);
  tasks$ = this.tasksSubject.asObservable();

  addTask(task: Task) {
    this.tasks.push(task);
    this.tasksSubject.next([...this.tasks]); // emit a new array
  }
}
