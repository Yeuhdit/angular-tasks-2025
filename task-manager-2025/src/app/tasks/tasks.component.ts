// task-manager-2025/src/app/tasks/tasks.component.ts
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';

interface Task {
  name: string;
  description: string;
  status: 'pending' | 'done';
  dueDate: string;
}

@Component({
  selector: 'app-tasks',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './tasks.component.html',
  styleUrl: './tasks.component.css'
})
export class TasksComponent {
  tasks: Task[] = [
    { name: 'ללמוד אנגולר', description: 'לסיים את כל השיעורים עד סוף השבוע', status: 'pending', dueDate: '2025-12-10' },
    { name: 'לקנות חלב', description: 'יש רק חצי ליטר במקרר', status: 'pending', dueDate: '2025-12-04' },
    { name: 'לנקות את החדר', description: 'הכול מבולגן!', status: 'done', dueDate: '2025-12-03' }
  ];
}