import { Component, Optional } from '@angular/core';
import { FormsModule, NgForm } from '@angular/forms';
import { Task } from '../task.model';
import { CommonModule } from '@angular/common';
import { MatDialogRef } from '@angular/material/dialog';
import { MatFormFieldModule } from '@angular/material/form-field';
import { MatInputModule } from '@angular/material/input';
import { MatSelectModule } from '@angular/material/select';
import { MatButtonModule } from '@angular/material/button';
import { TaskService } from '../task.service';
import { MatIconModule } from '@angular/material/icon';
import { MatDivider } from '@angular/material/divider';
import { MatCardModule } from '@angular/material/card';


@Component({
  selector: 'app-add-task',
  imports: [CommonModule,
    FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule,
    MatButtonModule,MatIconModule,MatDivider,MatCardModule],
      standalone:true,
  templateUrl: './add-task.html',
  styleUrl: './add-task.css'
})
export class AddTask {
task: Task = { title: '', description: '', status: 'Pending' };

  constructor(private taskService: TaskService, @Optional() private dialogRef?: MatDialogRef<AddTask>) {}

  onSubmit(form: NgForm) {
    if (form.valid) {
      this.taskService.addTask({ ...this.task });
      this.dialogRef?.close();
    }
  }

  onCancel() {
    this.dialogRef?.close();
  }
}
