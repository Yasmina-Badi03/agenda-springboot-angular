import { Routes } from '@angular/router';
import { RendezvousListComponent } from './rendezvous-list/rendezvous-list';
import { RendezvousFormComponent } from './rendezvous-form/rendezvous-form';

export const routes: Routes = [
  { path: '', component: RendezvousListComponent },
  { path: 'nouveau', component: RendezvousFormComponent },
  { path: 'modifier/:id', component: RendezvousFormComponent }

];