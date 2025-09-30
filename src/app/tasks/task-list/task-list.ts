import { CommonModule } from '@angular/common';
import { Component, OnChanges, SimpleChanges } from '@angular/core';
import { MatCardModule } from '@angular/material/card';
import { MatButtonModule } from '@angular/material/button';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { ChangeDetectorRef } from '@angular/core';
import { Task } from '../task.model';
import { TaskService } from '../task.service';
import { FormsModule } from '@angular/forms';
import { AddTask } from '../add-task/add-task';
import { MatGridListModule } from '@angular/material/grid-list';
import { Observable } from 'rxjs';
import { MatChipsModule } from '@angular/material/chips';
import { MatIconModule } from '@angular/material/icon';



@Component({
  selector: 'app-task-list',
  imports: [CommonModule, FormsModule, MatCardModule, MatButtonModule,MatGridListModule, MatDialogModule,AddTask,MatIconModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList{
tasks$: Observable<Task[]>; // declare

constructor(private taskService: TaskService) {
  this.tasks$ = this.taskService.tasks$; // assign inside constructor
}

}
