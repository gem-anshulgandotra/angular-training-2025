import { NgModule, provideBrowserGlobalErrorListeners, provideZonelessChangeDetection } from '@angular/core';
import { BrowserModule, provideClientHydration, withEventReplay } from '@angular/platform-browser';

import { AppRoutingModule, routes } from './app-routing-module';
import { MatToolbarModule } from '@angular/material/toolbar';
import { MatButtonModule } from '@angular/material/button';
import { App } from './app';
import { Header } from './header/header';
import { Footer } from './footer/footer';
import { HttpClientModule, provideHttpClient } from '@angular/common/http';
import { provideRouter, RouterModule } from '@angular/router';
import { MatCardActions, MatCardModule } from '@angular/material/card';
import { MatProgressSpinnerModule } from '@angular/material/progress-spinner';
import { MatSnackBarModule } from '@angular/material/snack-bar';
import { TaskDetail } from './tasks/task-detail/task-detail';
import { TaskList } from './tasks/task-list/task-list';
import { AddTask } from './tasks/add-task/add-task';
import { MatDivider } from '@angular/material/divider';
import { MatIconModule } from '@angular/material/icon';
import { MatSelectModule } from '@angular/material/select';
import { MatInputModule } from '@angular/material/input';
import { MatFormFieldModule } from '@angular/material/form-field';
import { FormsModule } from '@angular/forms';
import { MatPaginator, MatPaginatorModule } from '@angular/material/paginator';
import { MatTableDataSource, MatTableModule } from '@angular/material/table';
import { MatSortModule } from '@angular/material/sort';
import { Home } from './home/home';

@NgModule({
  declarations: [
    App,
    Header,
    Footer,
    AddTask,
    TaskDetail,
    TaskList,
    Home
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    MatToolbarModule,
    MatButtonModule,
    MatCardModule,
    MatPaginatorModule,
    MatSortModule,
    MatTableModule,
    MatProgressSpinnerModule,
    RouterModule,
    MatSnackBarModule,
    MatCardActions,
    HttpClientModule,
     FormsModule,
    MatFormFieldModule,
    MatInputModule,
    MatSelectModule, 
    MatIconModule,
    MatDivider,
  ],
  providers: [
    provideBrowserGlobalErrorListeners(),
    provideZonelessChangeDetection(),
    provideHttpClient(),
     provideRouter(routes), 
    provideClientHydration(withEventReplay())
  ],
  bootstrap: [App]
})
export class AppModule { }
