'use client';

import { useEffect, useState } from 'react';
import { getCharacters } from '@/services/api';
import { ApiServiceError } from '@/services/api';
import type { Character } from '@/types/api';
import CharacterCard from '@/components/CharacterCard';
import LoadingState from '@/components/LoadingState';

export default function Home() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchCharacters = async () => {
      try {
        setLoading(true);
        setError(null);
        const response = await getCharacters();
        setCharacters(response.results);
      } catch (err) {
        const errorMessage =
          err instanceof ApiServiceError
            ? err.message
            : 'Error al cargar los personajes. Por favor, intenta nuevamente.';
        setError(errorMessage);
        console.error('Error fetching characters:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacters();
  }, []);

  if (loading) {
    return (
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '40px 24px',
        }}
      >
        <LoadingState />
      </div>
    );
  }

  if (error) {
    return (
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '40px 24px',
        }}
      >
        <div
          style={{
            padding: '24px',
            backgroundColor: '#fee2e2',
            border: '2px solid #fca5a5',
            borderRadius: '16px',
            color: '#991b1b',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
          }}
        >
          <strong style={{ fontSize: '1.125rem' }}>Error:</strong>{' '}
          <span style={{ fontSize: '1rem' }}>{error}</span>
        </div>
      </div>
    );
  }

  if (characters.length === 0) {
    return (
      <div
        style={{
          maxWidth: '1400px',
          margin: '0 auto',
          padding: '40px 24px',
        }}
      >
        <div
          style={{
            padding: '24px',
            backgroundColor: '#dbeafe',
            border: '2px solid #93c5fd',
            borderRadius: '16px',
            color: '#1e40af',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
          }}
        >
          <p style={{ margin: 0, fontSize: '1.125rem', fontWeight: 500 }}>
            No se encontraron personajes.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div
      style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 24px',
      }}
    >
      <header style={{ marginBottom: '40px', textAlign: 'center' }}>
        <h1
          style={{
            fontSize: '3rem',
            fontWeight: 800,
            margin: '0 0 12px 0',
            background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
            WebkitBackgroundClip: 'text',
            WebkitTextFillColor: 'transparent',
            backgroundClip: 'text',
            lineHeight: 1.2,
          }}
        >
          Personajes de Rick and Morty
        </h1>
        <p
          style={{
            fontSize: '1.25rem',
            color: '#718096',
            margin: 0,
            fontWeight: 500,
          }}
        >
          Explora el universo de personajes más loco de la galaxia
        </p>
      </header>
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
          gap: '32px',
        }}
      >
        {characters.map((character) => (
          <CharacterCard key={character.id} character={character} />
        ))}
      </div>
    </div>
  );
}

