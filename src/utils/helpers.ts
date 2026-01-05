import type { CharacterStatus } from '@/types/api';

/**
 * Verifica si un personaje está vivo
 * @param status - Estado del personaje
 * @returns true si el personaje está vivo, false en caso contrario
 */
export function isAlive(status: CharacterStatus): boolean {
  return status === 'Alive';
}

/**
 * Obtiene el color asociado a un estado de personaje
 * @param status - Estado del personaje
 * @returns Color en formato hexadecimal
 */
export function getStatusColor(status: CharacterStatus): string {
  const colorMap: Record<CharacterStatus, string> = {
    Alive: '#10b981', // green
    Dead: '#ef4444', // red
    unknown: '#6b7280', // gray
  };
  return colorMap[status];
}

/**
 * Formatea el nombre de un personaje para mostrarlo
 * @param name - Nombre del personaje
 * @returns Nombre formateado
 */
export function formatCharacterName(name: string): string {
  return name.trim();
}

