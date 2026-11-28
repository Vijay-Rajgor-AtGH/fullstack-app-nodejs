import { Component, OnInit, inject } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { TaskService, Task } from './task.service';

@Component({
  selector: 'app-root',
  imports: [FormsModule],
  templateUrl: './app.component.html',
  styleUrl: './app.component.css'
})
export class AppComponent implements OnInit {
  private taskService = inject(TaskService);
  tasks: Task[] = [];
  newTitle = '';

  ngOnInit() {
    this.loadTasks();
  }

  loadTasks() {
    this.taskService.getTasks().subscribe(data => this.tasks = data);
  }

  createTask() {
    if (!this.newTitle.trim()) return;
    this.taskService.addTask(this.newTitle).subscribe(() => {
      this.newTitle = '';
      this.loadTasks();
    });
  }
}
