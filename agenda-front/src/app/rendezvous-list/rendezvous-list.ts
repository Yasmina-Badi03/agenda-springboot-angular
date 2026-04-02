import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RendezvousService, RendezVous } from '../rendezvous';
import { RouterLink } from '@angular/router';



@Component({
  selector: 'app-rendezvous-list',
  standalone: true,
  imports: [ CommonModule,RouterLink], 
  templateUrl: './rendezvous-list.html',
  styleUrls: ['./rendezvous-list.css'] 
})

export class RendezvousListComponent implements OnInit {
  rendezvous: RendezVous[] = [];

  constructor(private rdvService: RendezvousService) {}

  ngOnInit(): void {
    this.loadRendezvous();
  }

  loadRendezvous() {
    this.rdvService.getAll().subscribe(data => this.rendezvous = data);
  }

  delete(id: number) {
    this.rdvService.delete(id).subscribe(() => this.loadRendezvous());
  }

  markAsDone(id: number) {
    this.rdvService.markAsDone(id).subscribe(() => this.loadRendezvous());
  }
}