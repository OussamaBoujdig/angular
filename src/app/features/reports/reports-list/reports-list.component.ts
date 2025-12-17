import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { Router } from '@angular/router';
import { AppLayoutComponent } from '../../../shared/components/app-layout/app-layout.component';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-reports-list',
  standalone: true,
  imports: [CommonModule, AppLayoutComponent, FormsModule],
  templateUrl: './reports-list.component.html',
  styleUrl: './reports-list.component.css'
})
export class ReportsListComponent {
  selectedPeriod = 'daily';
  
  reports = [
    { 
      id: '1',
      title: 'Rapport Quotidien de Sécurité',
      type: 'Quotidien',
      date: '15 Déc 2024',
      period: '15 Décembre 2024',
      author: 'Superviseur Général',
      status: 'completed',
      observations: 8,
      incidents: 0,
      compliance: 98,
      sites: 'Site Alpha, Site Beta',
      workers: 40
    },
    { 
      id: '2',
      title: 'Rapport Quotidien de Sécurité',
      type: 'Quotidien',
      date: '14 Déc 2024',
      period: '14 Décembre 2024',
      author: 'Superviseur Général',
      status: 'completed',
      observations: 12,
      incidents: 1,
      compliance: 94,
      sites: 'Site Alpha, Site Gamma',
      workers: 55
    },
    { 
      id: '3',
      title: 'Rapport Quotidien de Sécurité',
      type: 'Quotidien',
      date: '13 Déc 2024',
      period: '13 Décembre 2024',
      author: 'Superviseur Général',
      status: 'completed',
      observations: 10,
      incidents: 0,
      compliance: 96,
      sites: 'Site Beta, Site Gamma',
      workers: 45
    },
    { 
      id: '4',
      title: 'Rapport Quotidien de Sécurité',
      type: 'Quotidien',
      date: '12 Déc 2024',
      period: '12 Décembre 2024',
      author: 'Superviseur Général',
      status: 'completed',
      observations: 15,
      incidents: 2,
      compliance: 89,
      sites: 'Site Alpha, Site Beta, Site Gamma',
      workers: 70
    }
  ];

  constructor(private router: Router) {}

  getStatusColor(status: string): string {
    if (status === 'completed') return 'bg-green-100 text-green-700';
    return 'bg-orange-100 text-orange-700';
  }

  getStatusLabel(status: string): string {
    return status === 'completed' ? 'Terminé' : 'En attente';
  }

  getComplianceColor(compliance: number): string {
    if (compliance >= 90) return 'text-green-600';
    if (compliance >= 80) return 'text-orange-600';
    return 'text-red-600';
  }

  downloadReport(reportId: string): void {
    const report = this.reports.find(r => r.id === reportId);
    if (!report) return;

    // Générer le contenu PDF
    this.generatePDFReport(report);
  }

  private generatePDFReport(report: any): void {
    // Créer le contenu du rapport en HTML pour simulation PDF
    const reportContent = this.generateReportContent(report);
    
    // Pour une vraie implémentation PDF, utilisez une bibliothèque comme jsPDF
    // Pour l'instant, on crée un fichier texte formaté
    const blob = new Blob([reportContent], { type: 'application/pdf' });
    
    const url = window.URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `Rapport_Quotidien_${report.date.replace(/\s+/g, '_')}.pdf`;
    
    document.body.appendChild(link);
    link.click();
    
    document.body.removeChild(link);
    window.URL.revokeObjectURL(url);
  }

  private generateReportContent(report: any): string {
    return `
═══════════════════════════════════════════════════════════════
              RAPPORT QUOTIDIEN DE SÉCURITÉ
                      SafeSite AI
═══════════════════════════════════════════════════════════════

TITRE: ${report.title}
DATE: ${report.period}
AUTEUR: ${report.author}
GÉNÉRÉ LE: ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}
STATUT: ${this.getStatusLabel(report.status)}

───────────────────────────────────────────────────────────────
                    INFORMATIONS GÉNÉRALES
───────────────────────────────────────────────────────────────

Sites concernés: ${report.sites}
Nombre de travailleurs: ${report.workers}

───────────────────────────────────────────────────────────────
                    STATISTIQUES DU JOUR
───────────────────────────────────────────────────────────────

📊 DONNÉES CLÉS:

  • Observations effectuées: ${report.observations}
  • Incidents signalés: ${report.incidents}
  • Taux de conformité: ${report.compliance}%

───────────────────────────────────────────────────────────────
                    ANALYSE QUOTIDIENNE
───────────────────────────────────────────────────────────────

1. OBSERVATIONS DE SÉCURITÉ
   Total: ${report.observations} observations
   
   Répartition:
   - Conformes: ${Math.round(report.observations * report.compliance / 100)}
   - Non-conformes: ${report.observations - Math.round(report.observations * report.compliance / 100)}

2. INCIDENTS
   Total: ${report.incidents} incident(s)
   
   Évaluation:
   ${report.incidents === 0 ? '✓ Aucun incident - Journée sécurisée' : 
     report.incidents <= 2 ? '⚠️  Incidents mineurs - Surveillance requise' :
     '❌ Incidents multiples - Action immédiate requise'}

3. CONFORMITÉ QUOTIDIENNE
   Taux: ${report.compliance}%
   
   Évaluation:
   ${report.compliance >= 95 ? '✓ EXCELLENT - Conformité optimale' : 
     report.compliance >= 85 ? '⚠️  BON - Améliorations possibles' : 
     '❌ INSUFFISANT - Actions correctives urgentes'}

───────────────────────────────────────────────────────────────
                    ACTIONS RECOMMANDÉES
───────────────────────────────────────────────────────────────

${report.compliance >= 95 ? 
  '• Maintenir les standards de sécurité actuels\n• Partager les bonnes pratiques avec les autres sites\n• Continuer la vigilance quotidienne' :
  report.compliance >= 85 ?
  '• Renforcer la sensibilisation sur les points d\'attention\n• Planifier une revue des procédures\n• Augmenter la fréquence des contrôles' :
  '• Réunion d\'urgence avec les chefs de chantier\n• Audit immédiat des zones à risque\n• Formation intensive du personnel\n• Mise en place d\'un plan d\'action correctif'}

───────────────────────────────────────────────────────────────
                    CONCLUSION
───────────────────────────────────────────────────────────────

Ce rapport quotidien présente l'état de la sécurité pour le ${report.period}.
Les données ont été collectées et analysées automatiquement par SafeSite AI.

Prochain rapport: ${this.getNextReportDate()}

Pour toute urgence ou question, contactez:
${report.author}
Email: admin@safesite.ai

═══════════════════════════════════════════════════════════════
        Généré par SafeSite AI - Système de Gestion de Sécurité
        ${new Date().toLocaleDateString('fr-FR')} à ${new Date().toLocaleTimeString('fr-FR')}
═══════════════════════════════════════════════════════════════
    `;
  }

  private getNextReportDate(): string {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    return tomorrow.toLocaleDateString('fr-FR');
  }

  generateReport(): void {
    const today = new Date().toLocaleDateString('fr-FR');
    alert(`Génération du rapport quotidien pour le ${today}...`);
  }
}
