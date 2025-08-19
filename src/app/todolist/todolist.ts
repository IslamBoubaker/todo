import { Component, Input } from '@angular/core';
import { ITask } from '../model/task.model'; // Le chemin est mis à jour

@Component({
  selector: 'app-todolist',
  templateUrl: './todolist.html',
  styleUrls: ['./todolist.css']
})
// Inside todolist.component.ts
export class todolist {
  @Input() task!:ITask
  
}