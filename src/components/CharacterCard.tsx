'use client';

import Link from 'next/link';
import type { Character } from '@/types/api';
import { getStatusColor } from '@/utils/helpers';
import LazyImage from './LazyImage';

interface CharacterCardProps {
  character: Character;
  onClick?: (character: Character) => void;
}

export default function CharacterCard({ character, onClick }: CharacterCardProps) {
  const statusColor = getStatusColor(character.status);
  const isClickable = !!onClick;

  const handleClick = () => {
    if (onClick) {
      onClick(character);
    }
  };

  const cardContent = (
    <div
      onClick={isClickable ? handleClick : undefined}
      style={{
        backgroundColor: '#ffffff',
        borderRadius: '16px',
        overflow: 'hidden',
        boxShadow: '0 2px 8px rgba(0, 0, 0, 0.08)',
        cursor: isClickable ? 'pointer' : 'pointer',
        transition: 'all 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
        border: '1px solid rgba(0, 0, 0, 0.05)',
        height: '100%',
      }}
      onMouseEnter={(e) => {
        e.currentTarget.style.transform = 'translateY(-8px) scale(1.02)';
        e.currentTarget.style.boxShadow = '0 12px 24px rgba(0, 0, 0, 0.15)';
      }}
      onMouseLeave={(e) => {
        e.currentTarget.style.transform = 'translateY(0) scale(1)';
        e.currentTarget.style.boxShadow = '0 2px 8px rgba(0, 0, 0, 0.08)';
      }}
    >
      <div style={{ position: 'relative', overflow: 'hidden' }}>
        <LazyImage
          src={character.image}
          alt={character.name}
          height="280px"
          style={{
            width: '100%',
            height: '280px',
            objectFit: 'cover',
            display: 'block',
          }}
        />
        <div
          style={{
            position: 'absolute',
            top: '12px',
            right: '12px',
            backgroundColor: statusColor,
            color: '#fff',
            padding: '6px 12px',
            borderRadius: '20px',
            fontSize: '0.75rem',
            fontWeight: 600,
            textTransform: 'uppercase',
            letterSpacing: '0.5px',
            boxShadow: '0 2px 8px rgba(0, 0, 0, 0.2)',
          }}
        >
          {character.status}
        </div>
      </div>
      <div style={{ padding: '20px' }}>
        <h3
          style={{
            margin: '0 0 12px 0',
            fontSize: '1.25rem',
            fontWeight: 700,
            color: '#1a202c',
            lineHeight: 1.3,
          }}
        >
          {character.name}
        </h3>
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
            <span
              style={{
                fontSize: '0.875rem',
                color: '#718096',
                fontWeight: 500,
              }}
            >
              Especie:
            </span>
            <span
              style={{
                fontSize: '0.875rem',
                color: '#2d3748',
                fontWeight: 600,
              }}
            >
              {character.species}
            </span>
          </div>
          {character.type && (
            <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
              <span
                style={{
                  fontSize: '0.875rem',
                  color: '#718096',
                  fontWeight: 500,
                }}
              >
                Tipo:
              </span>
              <span
                style={{
                  fontSize: '0.875rem',
                  color: '#2d3748',
                  fontWeight: 600,
                }}
              >
                {character.type}
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );

  // Si hay onClick personalizado, usar ese, sino usar Link para navegación
  if (onClick) {
    return cardContent;
  }

  return (
    <Link
      href={`/character/${character.id}`}
      style={{ textDecoration: 'none', color: 'inherit', display: 'block', height: '100%' }}
    >
      {cardContent}
    </Link>
  );
}

