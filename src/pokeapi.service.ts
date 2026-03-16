export interface PokemonData {
  name: string;
  weight: number;
}

export interface EvolutionChain {
  species: {
    name: string;
  };
  evolves_to: EvolutionChain[];
}

const BASE_URL = 'https://pokeapi.co/api/v2';

/**
 * Obtiene un recurso de la API y retorna el JSON
 * Lanza error si el status no es 200
 */
export async function getApiResource(url: string): Promise<any> {
  const response = await fetch(url);
  
  if (response.status !== 200) {
    throw new Error(`Error: ${response.status} al obtener ${url}`);
  }
  
  return response.json();
}

/**
 * Ordena una lista de Pokémon alfabéticamente usando bubble sort
 */
export function bubbleSortPokemon(pokemonList: PokemonData[]): PokemonData[] {
  const list = [...pokemonList];
  const n = list.length;
  
  for (let i = 0; i < n; i++) {
    for (let j = 0; j < n - i - 1; j++) {
      if (list[j].name > list[j + 1].name) {
        const temp = list[j];
        list[j] = list[j + 1];
        list[j + 1] = temp;
      }
    }
  }
  
  return list;
}

/**
 * Extrae los nombres de las especies en la cadena de evolución
 */
export function extractEvolutionNames(chain: EvolutionChain): string[] {
  const names: string[] = [chain.species.name];
  
  for (const evo of chain.evolves_to || []) {
    names.push(...extractEvolutionNames(evo));
  }
  
  return names;
}

/**
 * Obtiene el peso de cada Pokémon dado su nombre
 */
export async function getPokemonWeights(names: string[]): Promise<PokemonData[]> {
  const pokemonData: PokemonData[] = [];
  
  for (const name of names) {
    const data = await getApiResource(`${BASE_URL}/pokemon/${name}`);
    pokemonData.push({ name, weight: data.weight });
  }
  
  return pokemonData;
}

/**
 * Función principal que obtiene y ordena las evoluciones de Squirtle
 */
export async function getSquirtleEvolutionChain(): Promise<PokemonData[]> {
  const POKEMON_NAME = 'squirtle';
  
  try {
    // 1. Obtener datos de Squirtle
    const pokemonData = await getApiResource(`${BASE_URL}/pokemon/${POKEMON_NAME}`);
    const speciesUrl = pokemonData.species.url;

    // 2. Obtener datos de la especie
    const speciesData = await getApiResource(speciesUrl);
    const evolutionChainUrl = speciesData.evolution_chain.url;

    // 3. Obtener la cadena de evolución
    const chainData = await getApiResource(evolutionChainUrl);
    const chain = chainData.chain;

    // 4. Extraer nombres
    const names = extractEvolutionNames(chain);

    // 5. Obtener pesos
    const pokemonWeights = await getPokemonWeights(names);

    // 6. Ordenar alfabéticamente
    const sortedPokemon = bubbleSortPokemon(pokemonWeights);

    return sortedPokemon;
  } catch (error) {
    throw new Error(`Error al obtener la cadena de evolución de Squirtle: ${error}`);
  }
}
