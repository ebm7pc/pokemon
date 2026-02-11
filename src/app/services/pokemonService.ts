import { Injectable } from '@angular/core';
import { Pokemon } from '../interfaces/pokemon';

@Injectable({
  providedIn: 'root',
})
export class PokemonService {
  private pokemon: Pokemon[] = [
    { id: 1, name: 'Pikachu', type: 'Electric', force: 55 },
    { id: 2, name: 'Bulbasaur', type: 'Grass/Poison', force: 45 },
    { id: 3, name: 'Charmander', type: 'Fire', force: 39 },
    { id: 4, name: 'Squirtle', type: 'Water', force: 44 },
  ];

  constructor() {}
  getAllPokemon(): Pokemon[] {
    return this.pokemon;
  }
  
}
