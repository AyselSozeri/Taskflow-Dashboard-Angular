import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { Router } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-add-task',
  imports: [ReactiveFormsModule],
  templateUrl: './add-task.html',
  styleUrl: './add-task.css'
})
export class AddTask {
  taskForm = new FormGroup({
    title: new FormControl(''),
    description: new FormControl(''),
    status: new FormControl('Pending'),
    priority: new FormControl('Medium'),
    assignee: new FormControl('')
  });

  constructor(
    private taskService: TaskService,
    private router: Router
  ) {}

  onSubmit() {
    this.taskService.addTask({
      title: this.taskForm.value.title || '',
      description: this.taskForm.value.description || '',
      status: this.taskForm.value.status || 'Pending',
      priority: this.taskForm.value.priority || 'Medium',
      assignee: this.taskForm.value.assignee || ''
    });

    this.router.navigate(['/tasks']);
  }
}