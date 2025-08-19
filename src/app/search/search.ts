import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-search',
  standalone: true,
  imports: [CommonModule, FormsModule],
  templateUrl: './search.html',
  styleUrls: ['./search.css']
})
export class SearchComponent {
  query: string = '';
  message: string = '';

  // Liste d’exemple de tâches
  tasks: string[] = [
    'Faire les courses',
    'Envoyer un email',
    'Préparer la réunion',
    'Finir le TP Angular',
    'Appeler le client'
  ];

  search() {
    if (!this.query.trim()) {
      this.message = '❌ Veuillez entrer un mot à rechercher.';
      return;
    }

    const found = this.tasks.find(task =>
      task.toLowerCase().includes(this.query.trim().toLowerCase())
    );

    if (found) {
      this.message = `✅ Tâche trouvée : ${found}`;
    } else {
      this.message = '❌ Aucune tâche trouvée.';
    }
  }
}
