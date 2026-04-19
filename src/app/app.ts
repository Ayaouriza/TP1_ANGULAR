import { Component } from '@angular/core';
import { SalutationComponent } from './salutation/salutation';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [SalutationComponent],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class AppComponent {

  // anciennes propriétés (si tu les gardes)
  titre = 'Mon Application Angular 20';
  description = 'Ma première application Angular !';
  annee = 2025;
  version = 'Angular v20';

  // 🔥 nouvelles propriétés demandées
  prenom: string = 'Aya';   // mets ton prénom
  noteMax: number = 20;
  estEtudiant: boolean = true;

}