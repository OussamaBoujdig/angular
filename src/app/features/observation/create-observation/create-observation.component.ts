import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';
import { Router } from '@angular/router';
import { AiService } from '../../../core/services/ai.service';
import { ObservationInput } from '../../../core/models/ai.model';

@Component({
  selector: 'app-create-observation',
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
          <div class="ml-2">
            <h1 class="text-[18px] font-bold">Rapport Journalier</h1>
            <p class="text-[12px] text-[#6E6E73]">{{ currentDate }}</p>
          </div>
        </div>
      </header>
      <main class="p-4 space-y-6 pb-28">
        <!-- Weather & Attendance -->
        <div class="bg-white p-4 rounded-3xl">
          <h2 class="text-[16px] font-bold mb-4">Météo & Présence</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="bg-gray-50 p-3 rounded-xl">
              <p class="text-[12px] text-[#6E6E73]">Température (°C)</p>
              <input
                type="number"
                [(ngModel)]="temperature"
                class="text-[16px] font-semibold bg-transparent w-full"
                min="0"
                max="55"
              />
            </div>
            <div class="bg-gray-50 p-3 rounded-xl">
              <p class="text-[12px] text-[#6E6E73]">Ouvriers présents</p>
              <input type="number" [(ngModel)]="workers" class="text-[16px] font-semibold bg-transparent w-full" min="0" />
            </div>
          </div>
        </div>

        <!-- Critical Parameters -->
        <div class="bg-white p-4 rounded-3xl">
          <h2 class="text-[16px] font-bold mb-4">Paramètres critiques</h2>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div class="bg-gray-50 p-3 rounded-xl">
              <p class="text-[12px] text-[#6E6E73]">Densité de personnel</p>
              <select [(ngModel)]="crowdDensity" class="w-full bg-transparent text-[16px] font-semibold focus:outline-none">
                <option value="low">Normale</option>
                <option value="medium">Chargée</option>
                <option value="high">Très dense</option>
              </select>
            </div>
            <div class="bg-gray-50 p-3 rounded-xl flex items-center justify-between gap-2">
              <div>
                <p class="text-[12px] text-[#6E6E73]">Travaux en hauteur</p>
                <p class="text-[16px] font-semibold">{{ hasHeightWork ? 'Oui' : 'Non' }}</p>
              </div>
              <button
                type="button"
                (click)="toggleHeightWork()"
                class="px-3 py-2 rounded-lg font-semibold text-sm transition-colors"
                [ngClass]="hasHeightWork ? 'bg-[#1489F0] text-white' : 'bg-gray-200 text-gray-700'"
              >
                {{ hasHeightWork ? 'Critique' : 'Non concerné' }}
              </button>
            </div>
            <div class="bg-gray-50 p-3 rounded-xl">
              <p class="text-[12px] text-[#6E6E73]">Pause hydratation (minutes)</p>
              <input
                type="number"
                [(ngModel)]="hydrationInterval"
                class="text-[16px] font-semibold bg-transparent w-full"
                min="10"
                max="60"
              />
            </div>
          </div>
        </div>

        <!-- Safety Evaluations -->
        <div class="bg-white p-4 rounded-3xl">
          <h2 class="text-[16px] font-bold mb-4">Évaluations de Sécurité</h2>
          <div class="space-y-4">
            <div>
              <div class="flex justify-between mb-2">
                <span class="text-[14px]">Conformité EPI</span>
                <span class="text-[14px] font-semibold text-[#1489F0]">{{ epiCompliance }}%</span>
              </div>
              <input type="range" min="0" max="100" [(ngModel)]="epiCompliance" class="w-full" />
            </div>
          </div>
        </div>

        <!-- Photo Upload -->
        <div class="bg-white p-4 rounded-3xl">
          <h2 class="text-[16px] font-bold mb-4">Photos</h2>
          <button (click)="addPhoto()" class="w-full border-2 border-dashed border-gray-300 rounded-xl py-6 text-[#6E6E73] hover:border-[#1489F0] hover:text-[#1489F0]">
            <svg class="w-8 h-8 mx-auto mb-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M3 9a2 2 0 012-2h.93a2 2 0 001.664-.89l.812-1.22A2 2 0 0110.07 4h3.86a2 2 0 011.664.89l.812 1.22A2 2 0 0018.07 7H19a2 2 0 012 2v9a2 2 0 01-2 2H5a2 2 0 01-2-2V9z" />
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 13a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            Ajouter des photos
          </button>
        </div>
      </main>

      <!-- Fixed Bottom Buttons -->
      <div class="fixed bottom-0 left-0 right-0 bg-white border-t border-gray-200 p-4">
        <div class="grid grid-cols-2 gap-3">
          <button (click)="save()" class="bg-gray-100 text-gray-700 py-4 rounded-xl font-semibold hover:bg-gray-200 transition-colors">
            Enregistrer
          </button>
          <button (click)="analyzeWithAI()" class="bg-[#1489F0] text-white py-4 rounded-xl font-semibold hover:bg-[#0055D4] transition-colors flex items-center justify-center gap-2">
            <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M9.663 17h4.673M12 3v1m6.364 1.636l-.707.707M21 12h-1M4 12H3m3.343-5.657l-.707-.707m2.828 9.9a5 5 0 117.072 0l-.548.547A3.374 3.374 0 0014 18.469V19a2 2 0 11-4 0v-.531c0-.895-.356-1.754-.988-2.386l-.548-.547z" />
            </svg>
            Analyser (IA)
          </button>
        </div>
      </div>
    </div>
  `
})
export class CreateObservationComponent {
  currentDate = new Date().toLocaleDateString('fr-FR', { weekday: 'long', day: 'numeric', month: 'long' });
  workers = 15;
  epiCompliance = 85;
  temperature = 38;
  hasHeightWork = true;
  hydrationInterval = 25;
  crowdDensity: ObservationInput['crowdDensity'] = 'medium';

  constructor(
    private router: Router,
    private aiService: AiService
  ) {}

  goBack(): void {
    this.router.navigate(['/dashboard']);
  }

  addPhoto(): void {
    alert('Fonction d\'upload de photo à implémenter');
  }

  save(): void {
    alert('Observation enregistrée avec succès!');
    this.router.navigate(['/dashboard']);
  }

  toggleHeightWork(): void {
    this.hasHeightWork = !this.hasHeightWork;
  }

  analyzeWithAI(): void {
    this.aiService.analyzeObservation({
      workers: this.workers,
      epiCompliance: this.epiCompliance,
      temperature: this.temperature,
      hasHeightWork: this.hasHeightWork,
      hydrationInterval: this.hydrationInterval,
      crowdDensity: this.crowdDensity
    });
    this.router.navigate(['/observation/result']);
  }
}


