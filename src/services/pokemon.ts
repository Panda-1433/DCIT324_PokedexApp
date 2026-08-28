export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonDetails {
  id: number;
  name: string;
  height: number; // in decimeters
  weight: number; // in hectograms
  types: string[];
  image: string;
  stats: { name: string; value: number }[];
}

export interface PokemonCardData {
  id: number;
  name: string;
  formattedNumber: string;
  types: string[];
  image: string;
}

const POKEAPI_BASE = 'https://pokeapi.co/api/v2';

/**
 * Returns official high-res artwork URL for a given Pokémon ID
 */
export function getPokemonArtworkUrl(id: number): string {
  return `https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/${id}.png`;
}

/**
 * Format ID into 4-digit Pokédex string (e.g. 448 -> "#0448")
 */
export function formatPokedexNumber(id: number): string {
  return `#${id.toString().padStart(4, '0')}`;
}

/**
 * Capitalize first letter of Pokémon name and handle special names
 */
export function formatPokemonName(name: string): string {
  if (!name) return '';
  return name
    .split('-')
    .map((part) => part.charAt(0).toUpperCase() + part.slice(1))
    .join(' ');
}

/**
 * Extract Pokémon ID from its PokeAPI URL
 */
export function extractIdFromUrl(url: string): number {
  const matches = url.match(/\/pokemon\/(\d+)\//);
  if (matches && matches[1]) {
    return parseInt(matches[1], 10);
  }
  return 1;
}

/**
 * Fetch a list of Pokémon with complete card details (ID, name, artwork, types)
 */
export async function fetchPokemonList(
  limit: number = 40,
  offset: number = 0
): Promise<PokemonCardData[]> {
  try {
    const response = await fetch(`${POKEAPI_BASE}/pokemon?limit=${limit}&offset=${offset}`);
    if (!response.ok) {
      throw new Error(`Failed to fetch Pokémon list (Status: ${response.status})`);
    }
    const data = await response.json();

    // Batch fetch details for type information so cards display type badges accurately
    const detailPromises = data.results.map(async (item: { name: string; url: string }) => {
      const id = extractIdFromUrl(item.url);
      try {
        const detailRes = await fetch(item.url);
        if (detailRes.ok) {
          const detailData = await detailRes.json();
          const types = detailData.types.map((t: PokemonType) => t.type.name);
          const artwork =
            detailData.sprites?.other?.['official-artwork']?.front_default ||
            getPokemonArtworkUrl(id);

          return {
            id,
            name: item.name,
            formattedNumber: formatPokedexNumber(id),
            types,
            image: artwork,
          };
        }
      } catch {
        // Fallback if individual detail fetch fails
      }

      return {
        id,
        name: item.name,
        formattedNumber: formatPokedexNumber(id),
        types: ['normal'],
        image: getPokemonArtworkUrl(id),
      };
    });

    return await Promise.all(detailPromises);
  } catch (error) {
    console.error('Error fetching Pokémon list:', error);
    throw error;
  }
}

/**
 * Fetch full details for a single Pokémon by ID or name
 */
export async function fetchPokemonDetails(idOrName: string | number): Promise<PokemonDetails> {
  const query = typeof idOrName === 'string' ? idOrName.toLowerCase().trim() : idOrName;
  try {
    const response = await fetch(`${POKEAPI_BASE}/pokemon/${query}`);
    if (!response.ok) {
      throw new Error(`Pokémon "${idOrName}" not found (Status: ${response.status})`);
    }
    const data = await response.json();

    const types = data.types.map((t: PokemonType) => t.type.name);
    const image =
      data.sprites?.other?.['official-artwork']?.front_default || getPokemonArtworkUrl(data.id);
    const stats = data.stats.map((s: PokemonStat) => ({
      name: s.stat.name,
      value: s.base_stat,
    }));

    return {
      id: data.id,
      name: data.name,
      height: data.height,
      weight: data.weight,
      types,
      image,
      stats,
    };
  } catch (error) {
    console.error(`Error fetching details for ${idOrName}:`, error);
    throw error;
  }
}

/**
 * Search a single Pokémon by name or Pokédex ID and return card data format
 * Silently returns null if not found (404) or invalid query without logging console errors.
 */
export async function searchPokemonByNameOrId(query: string): Promise<PokemonCardData | null> {
  const trimmed = query.trim().toLowerCase();
  const isNumeric = /^\d+$/.test(trimmed);
  if (!isNumeric && trimmed.length < 3) {
    return null;
  }

  try {
    const response = await fetch(`${POKEAPI_BASE}/pokemon/${trimmed}`);
    if (!response.ok) {
      // 404 or other non-ok status: return null gracefully without console error
      return null;
    }
    const data = await response.json();
    const types = data.types.map((t: PokemonType) => t.type.name);
    const image =
      data.sprites?.other?.['official-artwork']?.front_default || getPokemonArtworkUrl(data.id);

    return {
      id: data.id,
      name: data.name,
      formattedNumber: formatPokedexNumber(data.id),
      types,
      image,
    };
  } catch {
    return null;
  }
}


