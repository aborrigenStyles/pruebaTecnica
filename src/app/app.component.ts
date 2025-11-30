import { Component, inject } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { RickMortyService } from './services/rick-morty.service';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [RouterOutlet],
  templateUrl: './app.component.html',
  styleUrl: './app.component.scss'
})
export class AppComponent {

  title = 'completionist-test';
  private api = inject(RickMortyService);

  constructor() {
    // ver lista de personajes
    this.api.getRandomCharacter().subscribe(data => {
      console.log('CHARACTERS:', data);
    });

    // ver personaje random
    this.api.getRandomCharacter().subscribe(data => {
      console.log('RANDOM CHARACTER:', data);
    });
  }
}
