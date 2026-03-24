import { Component } from '@angular/core';
import { ReactiveFormsModule, FormGroup, FormControl } from '@angular/forms';
import { ActivatedRoute, Router } from '@angular/router';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-edit-task',
  imports: [ReactiveFormsModule],
  templateUrl: './edit-task.html',
  styleUrl: './edit-task.css'
})
export class EditTask {

  taskForm = new FormGroup({
    title: new FormControl(''),
    description: new FormControl(''),
    status: new FormControl(''),
    priority: new FormControl(''),
    assignee: new FormControl('')
  });

  taskIndex = 0;

  constructor(
    private route: ActivatedRoute,
    private router: Router,
    private taskService: TaskService
  ) {
    this.taskIndex = Number(this.route.snapshot.paramMap.get('id'));

    const task = this.taskService.getTaskByIndex(this.taskIndex);

    if (task) {
      this.taskForm.setValue({
        title: task.title || '',
        description: task.description || '',
        status: task.status || '',
        priority: task.priority || '',
        assignee: task.assignee || ''
      });
    }
  }

  onSubmit() {
    this.taskService.updateTask(this.taskIndex, this.taskForm.value);
    this.router.navigate(['/tasks']);
  }

}