'use client';

import { useEffect, useState } from 'react';
import { useParams, useRouter } from 'next/navigation';
import { getCharacterById } from '@/services/api';
import { ApiServiceError } from '@/services/api';
import type { Character } from '@/types/api';
import { getStatusColor } from '@/utils/helpers';
import LazyImage from '@/components/LazyImage';
import LoadingState from '@/components/LoadingState';

export default function CharacterDetailPage() {
  const params = useParams();
  const router = useRouter();
  const [character, setCharacter] = useState<Character | null>(null);
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  const characterId = typeof params.id === 'string' ? parseInt(params.id, 10) : null;

  useEffect(() => {
    if (!characterId || isNaN(characterId)) {
      setError('ID de personaje inválido');
      setLoading(false);
      return;
    }

    const fetchCharacter = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await getCharacterById(characterId);
        setCharacter(data);
      } catch (err) {
        const errorMessage =
          err instanceof ApiServiceError
            ? err.message
            : 'Error al cargar el personaje. Por favor, intenta nuevamente.';
        setError(errorMessage);
        console.error('Error fetching character:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchCharacter();
  }, [characterId]);

  if (loading) {
    return (
      <div
        style={{
          maxWidth: '1200px',
          margin: '0 auto',
          padding: '40px 24px',
        }}
      >
        <LoadingState />
      </div>
    );
  }

  if (error || !character) {
    return (
      <div
        style={{
          maxWidth: '1200px',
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
            textAlign: 'center',
          }}
        >
          <h2 style={{ margin: '0 0 12px 0', fontSize: '1.5rem' }}>Error</h2>
          <p style={{ margin: 0, fontSize: '1rem' }}>{error || 'Personaje no encontrado'}</p>
          <button
            onClick={() => router.back()}
            style={{
              marginTop: '20px',
              padding: '12px 24px',
              backgroundColor: '#6366f1',
              color: '#ffffff',
              border: 'none',
              borderRadius: '12px',
              fontSize: '1rem',
              fontWeight: 600,
              cursor: 'pointer',
              transition: 'all 0.2s ease',
            }}
            onMouseEnter={(e) => {
              e.currentTarget.style.backgroundColor = '#4f46e5';
              e.currentTarget.style.transform = 'translateY(-2px)';
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.backgroundColor = '#6366f1';
              e.currentTarget.style.transform = 'translateY(0)';
            }}
          >
            Volver
          </button>
        </div>
      </div>
    );
  }

  const statusColor = getStatusColor(character.status);

  return (
    <div
      style={{
        maxWidth: '1200px',
        margin: '0 auto',
        padding: '40px 24px',
      }}
    >
      {/* Botón de volver */}
      <button
        onClick={() => router.back()}
        style={{
          marginBottom: '32px',
          padding: '10px 20px',
          backgroundColor: 'transparent',
          color: '#6366f1',
          border: '2px solid #6366f1',
          borderRadius: '12px',
          fontSize: '0.875rem',
          fontWeight: 600,
          cursor: 'pointer',
          transition: 'all 0.2s ease',
          display: 'flex',
          alignItems: 'center',
          gap: '8px',
        }}
        onMouseEnter={(e) => {
          e.currentTarget.style.backgroundColor = '#6366f1';
          e.currentTarget.style.color = '#ffffff';
        }}
        onMouseLeave={(e) => {
          e.currentTarget.style.backgroundColor = 'transparent';
          e.currentTarget.style.color = '#6366f1';
        }}
      >
        <span>←</span> Volver
      </button>

      {/* Contenedor principal */}
      <div
        style={{
          backgroundColor: '#ffffff',
          borderRadius: '24px',
          boxShadow: '0 4px 20px rgba(0, 0, 0, 0.1)',
          overflow: 'hidden',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr 2fr',
            gap: '0',
          }}
        >
          {/* Imagen */}
          <div
            style={{
              position: 'relative',
              backgroundColor: '#f5f7fa',
            }}
          >
            <LazyImage
              src={character.image}
              alt={character.name}
              height="100%"
              style={{
                minHeight: '500px',
                width: '100%',
                objectFit: 'cover',
              }}
            />
            <div
              style={{
                position: 'absolute',
                top: '20px',
                left: '20px',
                backgroundColor: statusColor,
                color: '#fff',
                padding: '8px 16px',
                borderRadius: '24px',
                fontSize: '0.875rem',
                fontWeight: 700,
                textTransform: 'uppercase',
                letterSpacing: '1px',
                boxShadow: '0 4px 12px rgba(0, 0, 0, 0.2)',
              }}
            >
              {character.status}
            </div>
          </div>

          {/* Información */}
          <div style={{ padding: '48px' }}>
            <h1
              style={{
                fontSize: '3rem',
                fontWeight: 800,
                margin: '0 0 24px 0',
                background: 'linear-gradient(135deg, #6366f1 0%, #8b5cf6 100%)',
                WebkitBackgroundClip: 'text',
                WebkitTextFillColor: 'transparent',
                backgroundClip: 'text',
                lineHeight: 1.2,
              }}
            >
              {character.name}
            </h1>

            <div
              style={{
                display: 'grid',
                gap: '24px',
                marginTop: '32px',
              }}
            >
              {/* Especie */}
              <div>
                <h3
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#718096',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Especie
                </h3>
                <p
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1a202c',
                    margin: 0,
                  }}
                >
                  {character.species}
                </p>
              </div>

              {/* Tipo */}
              {character.type && (
                <div>
                  <h3
                    style={{
                      fontSize: '0.875rem',
                      fontWeight: 600,
                      color: '#718096',
                      textTransform: 'uppercase',
                      letterSpacing: '1px',
                      margin: '0 0 8px 0',
                    }}
                  >
                    Tipo
                  </h3>
                  <p
                    style={{
                      fontSize: '1.25rem',
                      fontWeight: 600,
                      color: '#1a202c',
                      margin: 0,
                    }}
                  >
                    {character.type}
                  </p>
                </div>
              )}

              {/* Género */}
              <div>
                <h3
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#718096',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Género
                </h3>
                <p
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1a202c',
                    margin: 0,
                  }}
                >
                  {character.gender}
                </p>
              </div>

              {/* Origen */}
              <div>
                <h3
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#718096',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Origen
                </h3>
                <p
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1a202c',
                    margin: 0,
                  }}
                >
                  {character.origin.name}
                </p>
              </div>

              {/* Ubicación */}
              <div>
                <h3
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#718096',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Ubicación
                </h3>
                <p
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1a202c',
                    margin: 0,
                  }}
                >
                  {character.location.name}
                </p>
              </div>

              {/* Episodios */}
              <div>
                <h3
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#718096',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Episodios
                </h3>
                <p
                  style={{
                    fontSize: '1.25rem',
                    fontWeight: 600,
                    color: '#1a202c',
                    margin: 0,
                  }}
                >
                  {character.episode.length} episodio{character.episode.length !== 1 ? 's' : ''}
                </p>
              </div>

              {/* Fecha de creación */}
              <div>
                <h3
                  style={{
                    fontSize: '0.875rem',
                    fontWeight: 600,
                    color: '#718096',
                    textTransform: 'uppercase',
                    letterSpacing: '1px',
                    margin: '0 0 8px 0',
                  }}
                >
                  Creado
                </h3>
                <p
                  style={{
                    fontSize: '1rem',
                    fontWeight: 500,
                    color: '#718096',
                    margin: 0,
                  }}
                >
                  {new Date(character.created).toLocaleDateString('es-ES', {
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric',
                  })}
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

