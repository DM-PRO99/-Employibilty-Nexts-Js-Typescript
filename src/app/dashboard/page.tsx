'use client';

import { useEffect, useMemo, useState } from 'react';
import { getCharacters } from '@/services/api';
import { ApiServiceError } from '@/services/api';
import type { Character, CharacterStatus } from '@/types/api';
import CharacterCard from '@/components/CharacterCard';
import DashboardHeader from '@/components/DashboardHeader';
import FiltersPanel from '@/components/FiltersPanel';
import StatsCard from '@/components/StatsCard';
import LoadingState from '@/components/LoadingState';

interface CharacterStats {
  total: number;
  alive: number;
  dead: number;
  unknown: number;
}

export default function DashboardPage() {
  const [characters, setCharacters] = useState<Character[]>([]);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<CharacterStatus | 'all'>('all');
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [stats, setStats] = useState<CharacterStats>({
    total: 0,
    alive: 0,
    dead: 0,
    unknown: 0,
  });

  useEffect(() => {
    fetchCharacters();
  }, []);

  const fetchCharacters = async () => {
    try {
      setLoading(true);
      setError(null);
      const response = await getCharacters();
      setCharacters(response.results);
      calculateStats(response.results);
    } catch (err) {
      const errorMessage =
        err instanceof ApiServiceError
          ? err.message
          : 'Error inesperado al cargar los personajes';
      setError(errorMessage);
      console.error('Error fetching characters:', err);
    } finally {
      setLoading(false);
    }
  };

  const calculateStats = (list: Character[]) => {
    const alive = list.filter((c) => c.status === 'Alive').length;
    const dead = list.filter((c) => c.status === 'Dead').length;
    const unknown = list.filter((c) => c.status === 'unknown').length;

    setStats({
      total: list.length,
      alive,
      dead,
      unknown,
    });
  };

  const filteredCharacters = useMemo(() => {
    let filtered = [...characters];

    if (search.trim()) {
      filtered = filtered.filter((c) =>
        c.name.toLowerCase().includes(search.toLowerCase())
      );
    }

    if (statusFilter !== 'all') {
      filtered = filtered.filter((c) => c.status === statusFilter);
    }

    return filtered;
  }, [search, statusFilter, characters]);

  const totalCharacters = useMemo(() => {
    return filteredCharacters.length;
  }, [filteredCharacters]);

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

  return (
    <div
      style={{
        maxWidth: '1400px',
        margin: '0 auto',
        padding: '40px 24px',
      }}
    >
      <DashboardHeader
        title="Dashboard de Personajes"
        subtitle="Explora los personajes de Rick and Morty"
      />

      {/* Estadísticas */}
      <div
        style={{
          display: 'grid',
          gridTemplateColumns: 'repeat(auto-fit, minmax(220px, 1fr))',
          gap: '20px',
          marginBottom: '40px',
        }}
      >
        <StatsCard title="Total" value={stats.total} variant="default" />
        <StatsCard title="Alive" value={stats.alive} variant="success" />
        <StatsCard title="Dead" value={stats.dead} variant="danger" />
        <StatsCard title="Unknown" value={stats.unknown} variant="warning" />
      </div>

      {/* Filtros */}
      <div
        style={{
          backgroundColor: '#ffffff',
          padding: '24px',
          borderRadius: '16px',
          boxShadow: '0 2px 8px rgba(0, 0, 0, 0.06)',
          marginBottom: '32px',
          border: '1px solid rgba(0, 0, 0, 0.05)',
        }}
      >
        <FiltersPanel
          search={search}
          status={statusFilter}
          onSearchChange={setSearch}
          onStatusChange={(value) => setStatusFilter(value as CharacterStatus | 'all')}
        />
        <div
          style={{
            marginTop: '16px',
            paddingTop: '16px',
            borderTop: '1px solid #e2e8f0',
            textAlign: 'right',
          }}
        >
          <span
            style={{
              color: '#4a5568',
              fontSize: '0.875rem',
              fontWeight: 600,
            }}
          >
            Total visibles: <span style={{ color: '#6366f1' }}>{totalCharacters}</span>
          </span>
        </div>
      </div>

      {/* Lista de personajes */}
      {filteredCharacters.length === 0 ? (
        <div
          style={{
            padding: '32px',
            backgroundColor: '#dbeafe',
            border: '2px solid #93c5fd',
            borderRadius: '16px',
            color: '#1e40af',
            boxShadow: '0 4px 12px rgba(0, 0, 0, 0.1)',
            textAlign: 'center',
          }}
        >
          <p style={{ margin: 0, fontSize: '1.125rem', fontWeight: 500 }}>
            No se encontraron resultados.
          </p>
        </div>
      ) : (
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fill, minmax(300px, 1fr))',
            gap: '32px',
          }}
        >
          {filteredCharacters.map((character) => (
            <CharacterCard key={character.id} character={character} />
          ))}
        </div>
      )}
    </div>
  );
}
