import { Component } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { todolist } from "./todolist/todolist";
import { FormsModule } from '@angular/forms';
import { ITask } from './model/task.model';
import { SearchComponent } from "./search/search";
import { FormulaireComponent } from "./form/form";

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, todolist, FormsModule, SearchComponent, FormulaireComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  tasks: ITask[] = [
    { id: 1, name: 'Acheter du lait', finished:  (true) },
    { id: 2, name: 'Finir le projet Angular', finished: (false) },
    { id: 3, name: 'Lire un livre', finished: (true) }
  ];

  counter: number = 0;
  newTask: string = '';

  private intervalId: any;

  startCounter(operation: string): void {
    // Exécute l'opération immédiatement au premier clic
    this.executeOperation(operation);

    // Arrête tout minuteur existant avant d'en démarrer un nouveau
    this.clearCounterInterval();

    // Démarre l'opération répétée toutes les 100 millisecondes
    this.intervalId = setInterval(() => {
      this.executeOperation(operation);
    }, 180);
  }

  stopCounter(): void {
    this.clearCounterInterval();
  }

  private clearCounterInterval(): void {
    if (this.intervalId) {
      clearInterval(this.intervalId);
    }
  }

  private executeOperation(operation: string): void {
    if (operation === '+') {
      this.counter++;
    } else if (operation === '-' && this.counter > 0) {
      this.counter--;
    }
  }

  supprimerTache(index: number): void {
    this.tasks.splice(index, 1);
  }

  ajouterTache(): void {
    if (this.newTask.trim()) {
      const newId = this.tasks.length > 0 ? Math.max(...this.tasks.map(t => t.id)) + 1 : 1;
      this.tasks.push({
        id: newId,
        name: this.newTask.trim(),
        finished: false
      });
      this.newTask = '';
    }
  }
}