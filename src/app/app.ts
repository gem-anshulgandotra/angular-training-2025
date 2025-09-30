import { Component, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { TaskList } from './tasks/task-list/task-list';
import { AddTask } from './tasks/add-task/add-task';
import { MatDialog, MatDialogModule } from '@angular/material/dialog';
import { MatButtonModule } from '@angular/material/button';
import { MatToolbarModule } from '@angular/material/toolbar';

@Component({
  selector: 'app-root',
  imports: [MatToolbarModule, MatButtonModule, MatDialogModule, AddTask, TaskList,Header,Footer],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  protected readonly title = signal('task-manager-pro');
  constructor(private dialog: MatDialog) {}
  openAddTaskDialog() {
    this.dialog.open(AddTask, {
      width: '400px'
    });
  }
}
