import {useEffect, useState} from 'react';
import {formatDate} from './dates.js';

const OWNER = 'Nam';

export default function MyBookings() {
  const [bookings, setBookings] = useState([]);
  const [confirming, setConfirming] = useState(null);
  const [error, setError] = useState('');

  const load = () => fetch('/api/bookings').then((r) => r.json()).then(setBookings).catch(() => setError('Không tải được lịch'));
  useEffect(() => { load(); }, []);

  const cancel = async () => {
    const response = await fetch(`/api/bookings/${confirming.id}/cancel`, {method: 'POST'});
    setConfirming(null);
    if (!response.ok) setError('Không hủy được lịch');
    else setError('');
    load();
  };

  const mine = bookings.filter((b) => b.owner === OWNER);
  return (
    <section>
      <h1>Lịch của tôi</h1>
      {error && <p className="error">{error}</p>}
      {mine.length === 0 && <p>Bạn chưa có lịch nào</p>}
      <div className="cards">
        {mine.map((b) => (
          <article className="card" key={b.id}>
            <h2>{b.title}</h2>
            <p>{b.roomName}</p>
            <p>{formatDate(b.date)} · {b.startTime}–{b.endTime}</p>
            <span className={'badge ' + (b.status === 'cancelled' ? 'cancelled' : 'booked')}>{b.status === 'cancelled' ? 'Đã hủy' : 'Đã đặt'}</span>
            {b.status !== 'cancelled' && <div><button className="outline" onClick={() => setConfirming(b)}>Hủy lịch</button></div>}
          </article>
        ))}
      </div>
      {confirming && (
        <div className="overlay">
          <div className="dialog" role="dialog" aria-modal="true">
            <p>Bạn có chắc muốn hủy lịch “{confirming.title}” ({formatDate(confirming.date)}, {confirming.startTime}–{confirming.endTime}) không?</p>
            <div className="actions">
              <button className="outline" onClick={() => setConfirming(null)}>Không hủy</button>
              <button className="primary" onClick={cancel}>Hủy lịch</button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}