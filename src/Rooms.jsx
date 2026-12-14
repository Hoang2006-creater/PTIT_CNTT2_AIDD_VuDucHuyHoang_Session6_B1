import {useEffect, useState} from 'react';
import {formatDate, shiftDate, todayIso} from './dates.js';

export default function Rooms({onBook}) {
  const [rooms, setRooms] = useState([]);
  const [bookings, setBookings] = useState([]);
  const [date, setDate] = useState(todayIso());
  const [error, setError] = useState('');

  useEffect(() => {
    Promise.all([fetch('/api/rooms').then((r) => r.json()), fetch('/api/bookings').then((r) => r.json())])
      .then(([roomList, bookingList]) => { setRooms(roomList); setBookings(bookingList); })
      .catch(() => setError('Không tải được danh sách phòng'));
  }, []);

  return (
    <section>
      <h1>Phòng họp</h1>
      <div className="datebar">
        <button className="ghost" aria-label="Ngày trước" onClick={() => setDate(shiftDate(date, -1))}>‹</button>
        <span className="chip">Ngày: {formatDate(date)}</span>
        <button className="ghost" aria-label="Ngày sau" onClick={() => setDate(shiftDate(date, 1))}>›</button>
      </div>
      {error && <p className="error">{error}</p>}
      <div className="cards">
        {rooms.map((room) => {
          const taken = bookings.filter((b) => b.roomId === room.id && b.date === date && b.status !== 'cancelled');
          return (
            <article className="card" key={room.id}>
              <h2>{room.name}</h2>
              <p>Sức chứa: {room.capacity} người</p>
              {taken.map((b) => <p key={b.id}>{b.startTime}–{b.endTime} đã đặt</p>)}
              {taken.length === 0 && <p>Còn trống cả ngày</p>}
              <button className="primary" onClick={() => onBook(room.id, date)}>Đặt phòng này</button>
            </article>
          );
        })}
      </div>
    </section>
  );
}