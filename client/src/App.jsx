import React, { useEffect, useMemo, useState } from 'react';
import './App.css';
import { MOVIES, SLOTS, SEAT_TYPES } from './data';
import MovieList from './components/MovieList';
import SlotList from './components/SlotList';
import SeatSelector from './components/SeatSelector';
import LastBooking from './components/LastBooking';
import { getMovie, getSeats, getSlot, saveMovie, saveSeats, saveSlot, clearAll } from './utils/storage';

function hasAtLeastOneSeat(seats) {
  return Object.values(seats).some((v) => Number(v) > 0);
}

export default function App() {
  const [movie, setMovie] = useState(() => getMovie());
  const [slot, setSlot] = useState(() => getSlot());
  const [seats, setSeats] = useState(() => getSeats());
  const [lastBooking, setLastBooking] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    fetch('/api/booking')
      .then((res) => res.json())
      .then((data) => setLastBooking(data))
      .catch(() => setLastBooking({ message: 'no previous booking found' }));
  }, []);

  const onSelectMovie = (m) => { setMovie(m); saveMovie(m); };
  const onSelectSlot = (s) => { setSlot(s); saveSlot(s); };
  const onSeatChange = (type, val) => {
    const next = { ...seats, [type]: val };
    setSeats(next); saveSeats(next);
  };

  const canSubmit = useMemo(() => Boolean(movie) && Boolean(slot) && hasAtLeastOneSeat(seats), [movie, slot, seats]);

  const handleSubmit = async () => {
    if (!canSubmit || submitting) return;
    setSubmitting(true);
    try {
      const payload = { movie, seats, slot };
      const res = await fetch('/api/booking', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload)
      });
      if (res.status === 200) {
        setLastBooking({ movie, seats, slot });
        setMovie(''); setSlot(''); setSeats({}); clearAll();
        alert('Booking successful!');
      } else {
        const data = await res.json();
        alert(data?.message || 'Failed to book');
      }
    } catch (e) {
      alert('Network error');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="app">
      <h1>BookMyShow — Simple Movie Booking</h1>
      <p className="subtitle">Select a movie, slot, and seat counts, then submit.</p>

      <div className="container">
        <MovieList movies={MOVIES} selected={movie} onSelect={onSelectMovie} />
        <SlotList slots={SLOTS} selected={slot} onSelect={onSelectSlot} />
        <SeatSelector seatTypes={SEAT_TYPES} values={seats} onChange={onSeatChange} />

        <div className="group-block">
          <div className="actions">
            <button className="primary" disabled={!canSubmit || submitting} onClick={handleSubmit}>
              {submitting ? 'Booking…' : 'Submit Booking'}
            </button>
            <div className="footer">Selections persist via localStorage.</div>
          </div>
        </div>

        <LastBooking last={lastBooking} />
      </div>
    </div>
  );
}
