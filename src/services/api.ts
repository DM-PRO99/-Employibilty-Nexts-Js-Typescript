import type { CharactersApiResponse, Character, ApiError } from '@/types/api';

const API_BASE_URL = 'https://rickandmortyapi.com/api';

/**
 * Clase de error personalizada para errores de la API
 */
export class ApiServiceError extends Error {
  constructor(message: string, public statusCode?: number) {
    super(message);
    this.name = 'ApiServiceError';
  }
}

/**
 * Servicio centralizado para consumir la API de Rick and Morty
 */
class RickAndMortyApiService {
  private baseUrl: string;

  constructor(baseUrl: string = API_BASE_URL) {
    this.baseUrl = baseUrl;
  }

  /**
   * Obtiene la lista de personajes
   * @param page - Número de página (opcional)
   * @returns Promise con la respuesta de la API
   */
  async getCharacters(page: number = 1): Promise<CharactersApiResponse> {
    try {
      const response = await fetch(`${this.baseUrl}/character?page=${page}`);

      if (!response.ok) {
        throw new ApiServiceError(
          `Error al obtener personajes: ${response.statusText}`,
          response.status
        );
      }

      const data: CharactersApiResponse | ApiError = await response.json();

      // Verificar si la respuesta es un error
      if ('error' in data) {
        throw new ApiServiceError(data.error);
      }

      return data;
    } catch (error) {
      if (error instanceof ApiServiceError) {
        throw error;
      }
      throw new ApiServiceError(
        `Error de red: ${error instanceof Error ? error.message : 'Error desconocido'}`
      );
    }
  }

  /**
   * Obtiene un personaje por ID
   * @param id - ID del personaje
   * @returns Promise con el personaje
   */
  async getCharacterById(id: number): Promise<Character> {
    try {
      const response = await fetch(`${this.baseUrl}/character/${id}`);

      if (!response.ok) {
        throw new ApiServiceError(
          `Error al obtener personaje: ${response.statusText}`,
          response.status
        );
      }

      const data: Character | ApiError = await response.json();

      if ('error' in data) {
        throw new ApiServiceError(data.error);
      }

      return data;
    } catch (error) {
      if (error instanceof ApiServiceError) {
        throw error;
      }
      throw new ApiServiceError(
        `Error de red: ${error instanceof Error ? error.message : 'Error desconocido'}`
      );
    }
  }
}

// Instancia singleton del servicio
export const rickAndMortyApi = new RickAndMortyApiService();

// Funciones de conveniencia para mantener compatibilidad con código existente
export async function getCharacters(page: number = 1): Promise<CharactersApiResponse> {
  return rickAndMortyApi.getCharacters(page);
}

export async function getCharacterById(id: number): Promise<Character> {
  return rickAndMortyApi.getCharacterById(id);
}

