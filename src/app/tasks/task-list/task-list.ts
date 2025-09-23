import { CommonModule } from '@angular/common';
import { Component } from '@angular/core';
import { MatCardModule } from '@angular/material/card';



@Component({
  selector: 'app-task-list',
  imports: [MatCardModule,CommonModule],
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {

  tasks = [
    { title: 'Buy groceries', description: 'Milk, Bread, Eggs, Fruits' },
    { title: 'Finish project', description: 'Complete Angular assignment by tomorrow' },
    { title: 'Workout', description: 'Go for a 30-minute run' },
  ];
  
}
