import { Component, inject, signal } from '@angular/core';
import { FormBuilder, FormGroup, Validators, ReactiveFormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { TodoService } from '../../services/todo';

@Component({
  selector: 'app-todo-form',
  imports: [CommonModule, ReactiveFormsModule],
  templateUrl: './todo-form.html',
  styleUrl: './todo-form.css',
  standalone: true,
})
export class TodoForm {
  private formBuilder = inject(FormBuilder);
  private todoService = inject(TodoService);
  private router = inject(Router);

  // UI state signals
  isSubmitting = signal(false);
  successMessage = signal<string | null>(null);
  errorMessage = signal<string | null>(null);

  readonly titleMinLength = 3;

  todoForm: FormGroup = this.formBuilder.group({
    title: ['', [Validators.required, Validators.minLength(this.titleMinLength)]],
    description: [''],
  });

  getTitleErrorMessage(): string | null {
    // Read the title control once so checks below are easier to follow.
    const titleControl = this.todoForm.get('title');

    if (!titleControl || !titleControl.touched || !titleControl.invalid) {
      return null;
    }

    if (titleControl.errors?.['required']) {
      return 'Title is required';
    }

    if (titleControl.errors?.['minlength']) {
      return `Title must be at least ${this.titleMinLength} characters`;
    }

    return null;
  }

  /**
   * Handle form submission
   * This method is called when the user clicks the "Add Todo" button
   */
  onSubmit() {
    // Show validation messages immediately when submit is clicked.
    if (!this.todoForm.valid) {
      this.todoForm.markAllAsTouched();
      return;
    }

    this.isSubmitting.set(true);
    this.successMessage.set(null);
    this.errorMessage.set(null);

    const formData = {
      title: this.todoForm.value.title,
      description: this.todoForm.value.description,
    };

    this.todoService.create(formData).subscribe({
      next: () => {
        this.todoService.triggerRefresh();
        this.isSubmitting.set(false);
        this.router.navigate(['/tasks']);
      },
      error: (error) => {
        this.errorMessage.set('Failed to create todo. Please try again.');
        this.isSubmitting.set(false);
        console.error('Error creating todo:', error);
      },
    });
  }

  resetForm() {
    this.todoForm.reset();
    this.successMessage.set(null);
    this.errorMessage.set(null);
  }

  goToList() {
    this.router.navigate(['/tasks']);
  }
}
