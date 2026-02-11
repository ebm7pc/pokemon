import { Component } from "@angular/core";
import { PokemonService } from "../services/pokemonService";
import { Pokemon } from "../interfaces/pokemon";

@Component({
  selector: 'app-pokemon-list',
  templateUrl: './pokemonComponent.html',
})
export class PokemonListComponent {
  pokemonList: Pokemon[] = [];
    constructor(private pokemonService: PokemonService) {
        this.pokemonList = this.pokemonService.getAllPokemon();
    }
}