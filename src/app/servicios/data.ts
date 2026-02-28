import { Injectable } from '@angular/core';
import { HttpClient } from '@angular/common/http';
import { Observable, forkJoin } from 'rxjs';
import { switchMap } from 'rxjs/operators';

@Injectable({
  providedIn: 'root',
})
export class Data {
  private apiUrl = 'https://pokeapi.co/api/v2/pokemon?limit=20';

  constructor(private http: HttpClient) {}

  obtenerPersonajes(): Observable<any[]> {
    return this.http.get<any>(this.apiUrl).pipe(
      switchMap((config) => {
        const peticiones = config.results.map((pokemon: any) =>
          this.http.get<any>(pokemon.url)
        );
        return forkJoin(peticiones) as Observable<any[]>;
      })
    ) as Observable<any[]>;
  }
}
