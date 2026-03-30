import { Component, computed, effect, inject, signal } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo';
import { Todo } from '../../Models/todo.model';

@Component({
  selector: 'app-todo-list',
  imports: [CommonModule, RouterLink],
  templateUrl: './todo-list.html',
  styleUrl: './todo-list.css',
  standalone: true,
})
export class TodoList {
  private todoService = inject(TodoService);

  // Main state signals
  todos = signal<Todo[]>([]);
  isLoading = signal(true);
  errorMessage = signal<string | null>(null);
  deletingTodoId = signal<number | null>(null);
  updatingTodoId = signal<number | null>(null);

  // Derived values for the summary section
  completedCount = computed(() =>
    this.todos().filter((todo) => todo.isCompleted).length
  );

  pendingCount = computed(() =>
    this.todos().filter((todo) => !todo.isCompleted).length
  );

  constructor() {
    // This effect runs once at startup and again when triggerRefresh() is called.
    effect(() => {
      this.todoService.refresh$();
      this.loadTodos();
    });
  }


  loadTodos() {
    // Show loading state before the API request starts.
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.todoService.getAll().subscribe({
      next: (data) => {
        this.todos.set(data);
        this.isLoading.set(false);
      },
      error: (error) => {
        this.errorMessage.set('Failed to load todos. Please try again.');
        this.isLoading.set(false);
        console.error('Error loading todos:', error);
      },
    });
  }

  /**
   * Toggle the completion status of a todo
   * @param todo The todo to toggle
   */
  toggleTodoComplete(todo: Todo) {
    this.updatingTodoId.set(todo.id);

    // Keep existing title/description and only flip completion value.
    const updateData = {
      title: todo.title,
      description: todo.description ?? '',
      isCompleted: !todo.isCompleted,
    };

    this.todoService.update(todo.id, updateData).subscribe({
      next: (updatedTodo: Todo) => {
        this.todos.set(
          this.todos().map((todoItem) =>
            todoItem.id === updatedTodo.id ? updatedTodo : todoItem
          )
        );
        this.updatingTodoId.set(null);
      },
      error: (error) => {
        this.errorMessage.set('Failed to update todo. Please try again.');
        this.updatingTodoId.set(null);
        console.error('Error updating todo:', error);
      },
    });
  }

  /**
   * Delete a todo
   * @param id The ID of the todo to delete
   */
  deleteTodo(id: number) {
    // Simple browser confirmation so accidental deletes are avoided.
    if (!confirm('Are you sure you want to delete this todo?')) {
      return;
    }

    this.deletingTodoId.set(id);

    this.todoService.delete(id).subscribe({
      next: () => {
        this.todos.set(this.todos().filter((t) => t.id !== id));
        this.deletingTodoId.set(null);
      },
      error: (error) => {
        this.errorMessage.set('Failed to delete todo. Please try again.');
        this.deletingTodoId.set(null);
        console.error('Error deleting todo:', error);
      },
    });
  }

  getStatusText(isCompleted: boolean): string {
    return isCompleted ? 'Completed' : 'Pending';
  }

  getTodoClass(isCompleted: boolean): string {
    return isCompleted ? 'todo-item completed' : 'todo-item pending';
  }

  isDeleting(id: number): boolean {
    return this.deletingTodoId() === id;
  }

  isUpdating(id: number): boolean {
    return this.updatingTodoId() === id;
  }
}
