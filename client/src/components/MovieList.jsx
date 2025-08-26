import React from 'react';
export default function MovieList({ movies, selected, onSelect }) {
  return (
    <div className="group-block">
      <h3>Movies</h3>
      <div className="grid">
        {movies.map((m) => (
          <div key={m}
            className={`option ${selected === m ? 'selected' : ''}`}
            onClick={() => onSelect(m)} role="button" tabIndex={0}
            onKeyDown={(e)=>e.key==='Enter' && onSelect(m)}>
            {m}
          </div>
        ))}
      </div>
    </div>
  );
}
