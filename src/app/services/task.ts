import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class TaskService {
  tasks: any[] = [];

  constructor() {
    const savedTasks = localStorage.getItem('tasks');

    if (savedTasks) {
      this.tasks = JSON.parse(savedTasks);
    } else {
      this.tasks = [
        {
          title: 'Design login page',
          status: 'In Progress',
          priority: 'High',
          assignee: 'Aysel'
        },
        {
          title: 'Fix dashboard bug',
          status: 'Pending',
          priority: 'Medium',
          assignee: 'Ali'
        },
        {
          title: 'Create API service',
          status: 'Completed',
          priority: 'High',
          assignee: 'Mehmet'
        }
      ];
      this.saveTasks();
    }
  }

  getTasks() {
    return this.tasks;
  }

  addTask(task: any) {
    this.tasks.push(task);
    this.saveTasks();
  }

  deleteTask(index: number) {
    this.tasks.splice(index, 1);
    this.saveTasks();
  }

  saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(this.tasks));
  }

  getTaskByIndex(index: number) {
    return this.tasks[index];
  }
  
  updateTask(index: number, updatedTask: any) {
    this.tasks[index] = updatedTask;
    this.saveTasks();
  }
}