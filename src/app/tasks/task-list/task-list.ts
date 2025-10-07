import { ChangeDetectorRef, Component, ViewChild } from '@angular/core';
import { TaskService } from '../task-service';
import { Task } from '../task.model';
import { MatSnackBar } from '@angular/material/snack-bar';
import { MatTableDataSource } from '@angular/material/table';
import { MatPaginator } from '@angular/material/paginator';
import { MatSort } from '@angular/material/sort';

@Component({
  selector: 'app-task-list',
  standalone: false,
  templateUrl: './task-list.html',
  styleUrl: './task-list.css'
})
export class TaskList {
tasks: Task[] = [];
  loading = true;
   searchText = '';
    displayedColumns: string[] = ['title', 'status', 'actions'];
  dataSource = new MatTableDataSource<Task>([]);

    @ViewChild(MatPaginator) paginator!: MatPaginator;
  @ViewChild(MatSort) sort!: MatSort;
  constructor(private taskService: TaskService, private snackBar: MatSnackBar,private cd: ChangeDetectorRef) {}

  ngOnInit(): void {

    this.taskService.tasks$.subscribe({
    next: tasks => {
      this.dataSource.data = tasks.slice(0, 50); // update table
    },
  });

    this.taskService.fetchTasks().subscribe({
      next: data => {
        console.log(data);
        this.dataSource.data = data;
        this.loading = false;
        this.cd.detectChanges();

        this.dataSource.sortingDataAccessor = (item, property) => {
          switch (property) {
            case 'status':
              return item.completed ? 1 : 0;
            default:
              return (item as any)[property];
          }
        };


        setTimeout(() => {
          this.dataSource.paginator = this.paginator;
          this.dataSource.sort = this.sort;
        });
      },
      error: () => {
        this.snackBar.open('Failed to load tasks', 'Close', { duration: 3000 });
        this.loading = false;
        this.cd.detectChanges();
      }
    });
  }

    applyFilter(): void {
    this.dataSource.filter = this.searchText.trim().toLowerCase();
  }

  clearSearch(): void {
    this.searchText = '';
    this.applyFilter();
  }


}
