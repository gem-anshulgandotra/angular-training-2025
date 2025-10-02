import { ChangeDetectorRef, Component } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { TaskService } from '../task-service';
import { MatSnackBar } from '@angular/material/snack-bar';
import { Task } from '../task.model';

@Component({
  selector: 'app-task-detail',
  standalone: false,
  templateUrl: './task-detail.html',
  styleUrl: './task-detail.css'
})
export class TaskDetail {

  task?: Task;
  loading = true;

  constructor(
    private route: ActivatedRoute,
    private taskService: TaskService,
    private snackBar: MatSnackBar,
    private cd: ChangeDetectorRef
  ) {}

  ngOnInit(): void {
    // subscribe so it reacts when navigating between tasks
    this.route.paramMap.subscribe(params => {
      const id = params.get('id');
      if (id) {
        this.loading = true;
        this.taskService.getTaskById(+id).subscribe({
          next: (data) => {
            this.task = data;
            this.loading = false;
             this.cd.detectChanges();
          },
          error: (err) => {
            console.error('Error fetching task:', err);
            this.loading = false;
            this.snackBar.open('Failed to load task details', 'Close', { duration: 3000 });
             this.cd.detectChanges();
          }
        });
      }
    });
  }

}
