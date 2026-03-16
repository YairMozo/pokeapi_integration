import { test, expect } from '@playwright/test';
import {
  getApiResource,
  bubbleSortPokemon,
  extractEvolutionNames,
  getPokemonWeights,
  getSquirtleEvolutionChain,
  PokemonData,
} from '../src/pokeapi.service';

const BASE_URL = 'https://pokeapi.co/api/v2';
const POKEMON_NAME = 'squirtle';

test.describe('Pruebas de Integración - Cadena de Evoluciones de Squirtle', () => {
  
  // Test para obtener datos de Squirtle
  test('Obtener datos de Squirtle con status 200', async ({ page }) => {
    const response = await page.request.get(`${BASE_URL}/pokemon/${POKEMON_NAME}`);
    expect(response.status()).toBe(200);
  });

  // Test para obtener especie
  test('Obtener datos de la especie con status 200', async ({ page }) => {
    const pokemonData = await getApiResource(`${BASE_URL}/pokemon/${POKEMON_NAME}`);
    const response = await page.request.get(pokemonData.species.url);
    expect(response.status()).toBe(200);
  });

  // Test para obtener cadena de evolución
  test('Obtener cadena de evolución con status 200', async ({ page }) => {
    const pokemonData = await getApiResource(`${BASE_URL}/pokemon/${POKEMON_NAME}`);
    const speciesData = await getApiResource(pokemonData.species.url);
    const response = await page.request.get(speciesData.evolution_chain.url);
    expect(response.status()).toBe(200);
  });

  // Test para extraer nombres
  test('Extraer nombres de la cadena de evoluciones', async () => {
    const pokemonData = await getApiResource(`${BASE_URL}/pokemon/${POKEMON_NAME}`);
    const speciesData = await getApiResource(pokemonData.species.url);
    const chainData = await getApiResource(speciesData.evolution_chain.url);

    const names = extractEvolutionNames(chainData.chain);

    expect(names).toContain('squirtle');
    expect(names).toContain('wartortle');
    expect(names).toContain('blastoise');
  });

  // Test para ordenar alfabéticamente
  test('Ordenar Pokémon alfabéticamente sin usar .sort()', () => {
    const unsorted: PokemonData[] = [
      { name: 'charizard', weight: 90 },
      { name: 'blastoise', weight: 85 },
      { name: 'squirtle', weight: 20 },
      { name: 'wartortle', weight: 50 },
    ];

    const sorted = bubbleSortPokemon(unsorted);

    expect(sorted[0].name).toBe('blastoise');
    expect(sorted[1].name).toBe('charizard');
    expect(sorted[2].name).toBe('squirtle');
    expect(sorted[3].name).toBe('wartortle');
  });

  // Test para obtener pesos
  test('Obtener peso de los Pokémon', async () => {
    const names = [POKEMON_NAME, 'wartortle', 'blastoise'];
    const weights = await getPokemonWeights(names);

    expect(weights.length).toBe(3);
    expect(weights[0].weight).toBeGreaterThan(0);
  });

  // Test del flujo completo
  test('Flujo completo: obtener, extraer y ordenar evoluciones de Squirtle', async () => {
    const result = await getSquirtleEvolutionChain();

    // Verificar que están todos los Pokémon
    expect(result.length).toBe(3);
    
    // Verificar que están ordenados alfabéticamente
    expect(result[0].name).toBe('blastoise');
    expect(result[1].name).toBe('squirtle');
    expect(result[2].name).toBe('wartortle');

    // Mostrar resultados
    console.log('\n=== Cadena de Evoluciones de Squirtle (Ordenado Alfabéticamente) ===');
    for (const pokemon of result) {
      console.log(`${pokemon.name}: ${pokemon.weight}`);
    }
  });
});
