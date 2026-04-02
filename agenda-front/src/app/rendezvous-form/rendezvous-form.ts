import { Component, OnInit } from '@angular/core';
import { RendezvousService, RendezVous } from '../rendezvous';
import { FormsModule } from '@angular/forms';
import { CommonModule } from '@angular/common';
import { RouterLink, ActivatedRoute, Router } from '@angular/router';

@Component({
  selector: 'app-rendezvous-form',
  standalone: true,
  imports: [FormsModule, CommonModule, RouterLink],
  templateUrl: './rendezvous-form.html'
})
export class RendezvousFormComponent implements OnInit {
  rdv: RendezVous = { titre: '', description: '', dateHeure: '' };
  isEdit = false;

  constructor(
    private rdvService: RendezvousService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit() {
    const id = this.route.snapshot.paramMap.get('id');
    if (id) {
      this.isEdit = true;
      this.rdvService.getById(+id).subscribe(rdv => this.rdv = rdv);
    }
  }

  submit() {
    if (this.isEdit && this.rdv.id) {
      this.rdvService.update(this.rdv.id, this.rdv).subscribe(() => {
        alert('Rendez-vous modifié !');
        this.router.navigate(['']);
      });
    } else {
      this.rdvService.create(this.rdv).subscribe(() => {
        alert('Rendez-vous créé !');
        this.router.navigate(['']);
      });
    }
  }
}