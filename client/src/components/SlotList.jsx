import React from 'react';
export default function SlotList({ slots, selected, onSelect }) {
  return (
    <div className="group-block">
      <h3>Slots</h3>
      <div className="grid">
        {slots.map((s) => (
          <div key={s}
            className={`option ${selected === s ? 'selected' : ''}`}
            onClick={() => onSelect(s)} role="button" tabIndex={0}
            onKeyDown={(e)=>e.key==='Enter' && onSelect(s)}>
            {s}
          </div>
        ))}
      </div>
    </div>
  );
}
