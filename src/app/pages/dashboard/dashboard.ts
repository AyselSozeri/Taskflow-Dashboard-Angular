import { Component, AfterViewInit } from '@angular/core';
import { Chart } from 'chart.js/auto';
import { TaskService } from '../../services/task';

@Component({
  selector: 'app-dashboard',
  templateUrl: './dashboard.html',
  styleUrl: './dashboard.css'
})
export class Dashboard implements AfterViewInit {
  totalTasks = 0;
  completedTasks = 0;
  inProgressTasks = 0;
  pendingTasks = 0;

  constructor(private taskService: TaskService) {
    const tasks = this.taskService.getTasks();

    this.totalTasks = tasks.length;
    this.completedTasks = tasks.filter(t => t.status === 'Completed').length;
    this.inProgressTasks = tasks.filter(t => t.status === 'In Progress').length;
    this.pendingTasks = tasks.filter(t => t.status === 'Pending').length;
  }

  ngAfterViewInit() {
    new Chart('taskChart', {
      type: 'bar',
      data: {
        labels: ['Completed', 'In Progress', 'Pending'],
        datasets: [
          {
            label: 'Tasks',
            data: [
              this.completedTasks,
              this.inProgressTasks,
              this.pendingTasks
            ]
          }
        ]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false
      }
    });
  }
}