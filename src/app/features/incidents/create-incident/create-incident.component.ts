import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';

@Component({
  selector: 'app-create-incident',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <div class="min-h-screen bg-[#F5F5F7]">
      <header class="bg-white border-b border-gray-200">
        <div class="h-16 px-4 flex items-center">
          <button (click)="goBack()" class="p-2">
            <svg class="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 19l-7-7 7-7" />
            </svg>
          </button>
          <h1 class="text-[20px] font-bold ml-2">Signaler un Incident</h1>
        </div>
      </header>
      <main class="p-4">
        <div class="bg-white p-6 rounded-3xl space-y-4">
          <input type="text" [(ngModel)]="title" class="w-full px-4 py-3 bg-gray-50 rounded-xl" placeholder="Titre de l'incident" />
          <textarea [(ngModel)]="description" class="w-full px-4 py-3 bg-gray-50 rounded-xl" rows="4" placeholder="Description"></textarea>
          <button (click)="save()" class="w-full bg-[#1489F0] text-white py-4 rounded-xl font-semibold">Signaler</button>
        </div>
      </main>
    </div>
  `
})
export class CreateIncidentComponent {
  title = '';
  description = '';

  constructor(private router: Router) {}

  goBack(): void {
    this.router.navigate(['/incidents']);
  }

  save(): void {
    alert('Incident signalé!');
    this.goBack();
  }
}



