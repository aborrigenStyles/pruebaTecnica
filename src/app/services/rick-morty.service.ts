import { inject, Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';

@Injectable({ providedIn: 'root' })
export class RickMortyService {

  private http = inject(HttpClient);
  private api = 'https://rickandmortyapi.com/api/character';

  getCharacters() {
    return this.http.get(this.api);
  }

  getRandomCharacter() {
    const id = Math.floor(Math.random() * 826) + 1;
    return this.http.get(`${this.api}/${id}`);
  }
}
