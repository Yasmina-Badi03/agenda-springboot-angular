import { Component } from '@angular/core';
import { FormsModule } from '@angular/forms';
import { provideHttpClient } from '@angular/common/http';
import { RouterLink, RouterOutlet } from '@angular/router'; 
import { RendezvousFormComponent } from './rendezvous-form/rendezvous-form';
import { RendezvousListComponent } from './rendezvous-list/rendezvous-list';



@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    FormsModule,
    RouterOutlet,
  ],
 
  templateUrl: './app.html',
  styleUrls: ['./app.css']
})
export class App {
  protected title = 'agenda-front';
}