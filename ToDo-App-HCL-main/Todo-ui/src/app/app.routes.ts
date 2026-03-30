import { Routes } from '@angular/router';
import { TodoList } from './components/todo-list/todo-list';
import { TodoForm } from './components/todo-form/todo-form';
import { TodoEdit } from './components/todo-edit/todo-edit';

export const routes: Routes = [
	{ path: '', redirectTo: 'tasks', pathMatch: 'full' },
	{ path: 'tasks', component: TodoList },
	{ path: 'tasks/create', component: TodoForm },
	{ path: 'tasks/edit/:id', component: TodoEdit },
	{ path: '**', redirectTo: 'tasks' },
];
