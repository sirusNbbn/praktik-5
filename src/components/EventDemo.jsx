// EventDemo.jsx

import React, { useState } from 'react';

const EventDemo = () => {
  // State untuk menampilkan pesan event
  const [message, setMessage] = useState('Event message will appear here');
  // State untuk melacak posisi mouse
  const [position, setPosition] = useState({ x: 0, y: 0 });
  // State untuk info keyboard
  const [keyInfo, setKeyInfo] = useState('');
  // State untuk menyimpan ID timeout
  const [timeoutId, setTimeoutId] = useState(null);

  // --- Click Events ---
  const handleClick = () => {
    setMessage('Tombol diklik!');
  };

  const handleDoubleClick = () => {
    setMessage('Double click terdeteksi!');
  };

  // --- Mouse Events ---
  const handleMouseMove = (event) => {
    // Menggunakan clientX/clientY untuk mendapatkan posisi relatif thd viewport
    setPosition({
      x: event.clientX,
      y: event.clientY,
    });
  };

  const handleMouseEnter = () => {
    setMessage('Mouse masuk area!');
  };

  const handleMouseLeave = () => {
    setMessage('Mouse keluar area!');
  };

  // --- Keyboard Events ---
  const handleKeyDown = (event) => {
    setKeyInfo(`Key Down: ${event.key}, Code: ${event.code}`);
    
    // Hapus timeout sebelumnya jika ada
    if (timeoutId) {
      clearTimeout(timeoutId);
    }
  };
  
  const handleKeyUp = (event) => {
     setKeyInfo(`Key Up: ${event.key}`);
     
     // Set timeout untuk membersihkan pesan setelah 1 detik
     const newTimeoutId = setTimeout(() => {
        setKeyInfo('');
     }, 1000); // 1000 ms = 1 detik
     setTimeoutId(newTimeoutId);
  };

  // --- Context Menu Event ---
  const handleContextMenu = (event) => {
    event.preventDefault(); // Mencegah menu konteks default browser
    setMessage('Event klik kanan dicegah!');
  };

  return (
    <div className="event-demo-container">
      <h2>Demo Penanganan Event</h2>

      {/* --- Button Events --- */}
      <div className="button-group">
        <h3>Click Events</h3>
        <button onClick={handleClick} className="btn btn-primary">
          Klik Saya
        </button>
        <button onDoubleClick={handleDoubleClick} className="btn btn-secondary">
          Double Klik Saya
        </button>
        <button onContextMenu={handleContextMenu} className="btn btn-warning">
          Right Click Saya
        </button>
      </div>

      {/* --- Mouse Area Events --- */}
      <div
        className="mouse-area"
        onMouseMove={handleMouseMove}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
      >
        <h3>Area Interaksi Mouse</h3>
        <p>Gerakkan mouse di dalam kotak ini.</p>
        <p>Posisi: X: {position.x}, Y: {position.y}</p>
      </div>

      {/* --- Keyboard Events --- */}
      <div className="keyboard-demo">
        <h3>Demo Keyboard Event</h3>
        <p>Ketik di dalam input di bawah ini:</p>
        <input
          type="text"
          placeholder="Ketik sesuatu di sini..."
          onKeyDown={handleKeyDown}
          onKeyUp={handleKeyUp}
          className="keyboard-input"
        />
        {/* Tampilkan info key jika ada */}
        {keyInfo && <p className="key-info">{keyInfo}</p>}
      </div>

      {/* --- Message Display --- */}
      <div className="message-display">
        <h3>Pesan Event:</h3>
        <p className="message-box">
          {message}
        </p>
      </div>
    </div>
  );
};

export default EventDemo;