import React, { useState, useEffect } from 'react';
import { Clock } from 'phosphor-react';
import { format } from 'date-fns';

const Header = () => {
  const [currentTime, setCurrentTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setCurrentTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header style={{ marginBottom: '2rem', borderBottom: '2px solid var(--border-color)', paddingBottom: '1rem' }}>
      <h1 style={{ fontSize: '2.5rem', marginBottom: '0.5rem' }}>Daily Log</h1>
      <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem', color: 'var(--secondary-text)' }}>
        <Clock size={20} />
        <span>{format(currentTime, 'EEEE, MMMM do, yyyy — hh:mm a')}</span>
      </div>
    </header>
  );
};

export default Header;
