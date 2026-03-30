import { CommonModule } from '@angular/common';
import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterLink } from '@angular/router';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-edit',
  imports: [CommonModule, ReactiveFormsModule, RouterLink],
  templateUrl: './todo-edit.html',
  styleUrl: './todo-edit.css',
  standalone: true,
})
export class TodoEdit {
  private route = inject(ActivatedRoute);
  private router = inject(Router);
  private formBuilder = inject(FormBuilder);
  private todoService = inject(TodoService);

  isLoading = signal(true);
  isSaving = signal(false);
  errorMessage = signal<string | null>(null);

  private todoId: number | null = null;

  editForm: FormGroup = this.formBuilder.group({
    title: ['', [Validators.required, Validators.minLength(3)]],
    description: [''],
    isCompleted: [false],
  });

  constructor() {
    const idFromRoute = Number(this.route.snapshot.paramMap.get('id'));

    if (!idFromRoute || Number.isNaN(idFromRoute)) {
      this.errorMessage.set('Invalid task id.');
      this.isLoading.set(false);
      return;
    }

    this.todoId = idFromRoute;
    this.loadTaskForEdit(idFromRoute);
  }

  loadTaskForEdit(id: number) {
    this.isLoading.set(true);
    this.errorMessage.set(null);

    this.todoService.getById(id).subscribe({
      next: (task) => {
        this.editForm.patchValue({
          title: task.title,
          description: task.description ?? '',
          isCompleted: task.isCompleted,
        });

        this.isLoading.set(false);
      },
      error: (error: { status?: number }) => {
        this.errorMessage.set(
          error?.status === 404
            ? 'Task not found.'
            : 'Failed to load task details. Please try again.'
        );
        this.isLoading.set(false);
        console.error('Error loading task for edit:', error);
      },
    });
  }

  saveTask() {
    if (this.editForm.invalid || this.todoId === null) {
      this.editForm.markAllAsTouched();
      return;
    }

    this.isSaving.set(true);
    this.errorMessage.set(null);

    const formValue = this.editForm.value;
    const updateData = {
      title: String(formValue.title ?? '').trim(),
      description: String(formValue.description ?? '').trim(),
      isCompleted: Boolean(formValue.isCompleted),
    };

    this.todoService.update(this.todoId, updateData).subscribe({
      next: () => {
        this.todoService.triggerRefresh();
        this.router.navigate(['/tasks']);
      },
      error: (error) => {
        this.errorMessage.set('Failed to save task. Please try again.');
        this.isSaving.set(false);
        console.error('Error saving task:', error);
      },
    });
  }
}
