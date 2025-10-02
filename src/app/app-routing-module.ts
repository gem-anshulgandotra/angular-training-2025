import { NgModule } from '@angular/core';
import { RouterModule, Routes } from '@angular/router';
import { TaskList } from './tasks/task-list/task-list';
import { TaskDetail } from './tasks/task-detail/task-detail';
import { AddTask } from './tasks/add-task/add-task';

export const routes: Routes = [
  { path: '', redirectTo: '/tasks', pathMatch: 'full',runGuardsAndResolvers:'always' },
  { path: 'tasks', component: TaskList },
  { path: 'tasks/:id', component: TaskDetail ,runGuardsAndResolvers:'always'},
  { path: 'add-task', component: AddTask },
  { path: '**', redirectTo: '/tasks',runGuardsAndResolvers:'always' }
];

@NgModule({
  imports: [RouterModule.forRoot(routes,{onSameUrlNavigation:'reload'})],
  exports: [RouterModule]
})
export class AppRoutingModule { }
