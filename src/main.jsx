import {useState} from 'react';
import {createRoot} from 'react-dom/client';
import BookingForm from './BookingForm.jsx';
import Rooms from './Rooms.jsx';
import MyBookings from './MyBookings.jsx';
import './styles.css';

const tabs = [['book', 'Đặt phòng'], ['rooms', 'Phòng họp'], ['mine', 'Lịch của tôi']];

function App() {
  const [tab, setTab] = useState('book');
  const [prefill, setPrefill] = useState({});
  const bookRoom = (roomId, date) => {
    setPrefill({roomId: String(roomId), date, key: Date.now()});
    setTab('book');
  };
  return (
    <>
      <header className="topbar">
        <span className="brand">Đặt phòng họp</span>
        <nav>
          {tabs.map(([id, label]) => (
            <button key={id} className={'navlink' + (tab === id ? ' active' : '')} onClick={() => setTab(id)}>{label}</button>
          ))}
        </nav>
      </header>
      <main>
        {tab === 'book' && <><h1>Đặt phòng</h1><BookingForm key={prefill.key} prefill={prefill} /></>}
        {tab === 'rooms' && <Rooms onBook={bookRoom} />}
        {tab === 'mine' && <MyBookings />}
      </main>
    </>
  );
}

createRoot(document.getElementById('root')).render(<App />);