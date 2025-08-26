import React from 'react';
export default function LastBooking({ last }) {
  return (
    <div className="last-booking">
      <h3>Last Booking Details</h3>
      {!last || last.message ? (<p>no previous booking found</p>) : (
        <div className="last-card">
          <div><strong>Movie:</strong> {last.movie}</div>
          <div><strong>Slot:</strong> {last.slot}</div>
          <div className="seats-list"><strong>Seats:</strong>
            <ul>
              {Object.entries(last.seats || {}).map(([k,v]) => (<li key={k}>{k}: {v}</li>))}
            </ul>
          </div>
        </div>
      )}
    </div>
  );
}
