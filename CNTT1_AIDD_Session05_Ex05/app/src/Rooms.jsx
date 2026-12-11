import {useEffect, useState} from 'react';

export default function Rooms({onBookRoom}) {
  const [rooms, setRooms] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    let active = true;
    fetch('/api/rooms')
      .then((response) => {
        if (!response.ok) throw new Error('Không tải được danh sách phòng');
        return response.json();
      })
      .then((data) => {
        if (active) {
          setRooms(data);
          setLoading(false);
        }
      })
      .catch((err) => {
        if (active) {
          setError(err.message);
          setLoading(false);
        }
      });
    return () => {
      active = false;
    };
  }, []);

  return (
    <section aria-label="Danh sách phòng họp">
      <p className="rooms-subtitle">Chọn phòng họp phù hợp và đặt lịch nhanh chóng</p>
      {loading && <p className="status-text">Đang tải danh sách phòng...</p>}
      {error && <p className="error-text">{error}</p>}
      {!loading && !error && rooms.length === 0 && (
        <p className="status-text">Chưa có phòng họp nào.</p>
      )}
      {!loading && !error && rooms.length > 0 && (
        <div className="room-grid">
          {rooms.map((room) => (
            <article key={room.id} className="room-card">
              <div className="room-card-info">
                <h2 className="room-name">{room.name}</h2>
                <p className="room-capacity">
                  <svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                    <path d="M22 21v-2a4 4 0 0 0-3-3.87" />
                    <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                  </svg>
                  <span>Sức chứa: {room.capacity} người</span>
                </p>
              </div>
              <button type="button" className="btn-primary room-book-btn" onClick={() => onBookRoom(room.id)}>
                Đặt phòng này
              </button>
            </article>
          ))}
        </div>
      )}
    </section>
  );
}
