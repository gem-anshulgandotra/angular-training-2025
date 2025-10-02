import { ChangeDetectorRef, Component } from '@angular/core';
import { TaskService } from '../task-service';
import { Task } from '../task.model';
import { MatSnackBar } from '@angular/material/snack-bar';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
tasks: Task[] = [];
  loading = true;

  constructor(private taskService: TaskService, private snackBar: MatSnackBar,private cd: ChangeDetectorRef) {}

  ngOnInit(): void {
    this.taskService.fetchTasks().subscribe({
      next: data => {
        this.tasks = data.slice(0, 10);
        this.loading = false;
        this.cd.detectChanges();
      },
      error: () => {
        this.snackBar.open('Failed to load tasks', 'Close', { duration: 3000 });
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

}
