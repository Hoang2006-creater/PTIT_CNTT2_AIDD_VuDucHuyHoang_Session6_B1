import {useEffect, useState} from 'react';
import {formatDate} from './dates.js';

const empty = {roomId: '1', owner: 'Nam', title: '', date: '2026-12-16', startTime: '09:00', endTime: '10:00'};

export default function BookingForm({prefill = {}}) {
  const [rooms, setRooms] = useState([]);
  const [form, setForm] = useState({...empty, ...(prefill.roomId ? {roomId: prefill.roomId} : {}), ...(prefill.date ? {date: prefill.date} : {})});
  const [message, setMessage] = useState('');
  const [dateText, setDateText] = useState(formatDate(form.date));
  const changeDate = (event) => {
    const text = event.target.value;
    setDateText(text);
    const m = text.match(/^(\d{1,2})\/(\d{1,2})\/(\d{4})$/);
    setForm({...form, date: m ? `${m[3]}-${m[2].padStart(2, '0')}-${m[1].padStart(2, '0')}` : ''});
  };

  useEffect(() => {
    fetch('/api/rooms').then((response) => response.json()).then(setRooms);
  }, []);

  const field = (name) => ({value: form[name], onChange: (event) => setForm({...form, [name]: event.target.value})});

  const submit = async (event) => {
    event.preventDefault();
    const response = await fetch('/api/bookings', {method: 'POST', body: JSON.stringify(form)});
    const result = await response.json();
    setMessage(response.ok ? 'Đã đặt phòng' : result.error);
  };

  return (
    <form onSubmit={submit}>
      <label>Phòng <select {...field('roomId')}>{rooms.map((room) => <option key={room.id} value={room.id}>{room.name}</option>)}</select></label>
      <label>Nội dung <input {...field('title')} /></label>
      <label>Ngày <input inputMode="numeric" placeholder="dd/mm/yyyy" value={dateText} onChange={changeDate} /></label>
      <label>Từ <input type="time" {...field('startTime')} /></label>
      <label>Đến <input type="time" {...field('endTime')} /></label>
      <button>Đặt phòng</button>
      <p>{message}</p>
    </form>
  );
}
