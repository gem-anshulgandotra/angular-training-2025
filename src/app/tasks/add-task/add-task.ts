import { Component, Optional } from '@angular/core';
import { Task } from '../task.model';
import { MatDialogRef } from '@angular/material/dialog';
import { FormsModule, NgForm } from '@angular/forms';
import { TaskService } from '../task-service';
import { Router } from '@angular/router';
@Component({
  selector: 'app-add-task',
  standalone: false,
  templateUrl: './add-task.html',
  styleUrl: './add-task.css'
})
export class AddTask {

  task: Task = { title: '', description: '', status: 'Pending' };

  constructor(private taskService: TaskService,private router: Router) {}

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.taskService.addTask({ ...this.task });
      console.log(this.task)
       this.router.navigate(['/tasks']);
    }
  }

}
