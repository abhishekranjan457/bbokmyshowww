import React from 'react';
export default function SeatSelector({ seatTypes, values, onChange }) {
  return (
    <div className="group-block">
      <h3>Seat Types</h3>
      <div className="seats-grid">
        {seatTypes.map((type) => (
          <div key={type} className="seat-type">
            <h4>{`Type ${type}`}</h4>
            <input id={`seat-${type}`} type="number" min="0"
              value={values[type] ?? 0}
              onChange={(e)=> onChange(type, Math.max(0, Number(e.target.value)))} />
          </div>
        ))}
      </div>
    </div>
  );
}
