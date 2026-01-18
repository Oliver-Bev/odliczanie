import { useState, useEffect } from 'react';
import './App.css';

function App() {
  const exams = [
    { name: 'Język Polski Podstawowy', date: new Date('2026-05-04T09:00:00').getTime(), color: '#e74c3c' },
    { name: 'Matematyka Podstawowa', date: new Date('2026-05-05T09:00:00').getTime(), color: '#3498db' },
    { name: 'Język Angielski Podstawowy', date: new Date('2026-05-06T09:00:00').getTime(), color: '#2ecc71' },
    { name: 'Język Angielski Rozszerzony', date: new Date('2026-05-07T14:00:00').getTime(), color: '#27ae60' },
     { name: 'Matematyka Rozszerzona', date: new Date('2026-05-11T09:00:00').getTime(), color: '#2980b9' },
    { name: 'Biologia Rozszerzona', date: new Date('2026-05-08T09:00:00').getTime(), color: '#9b59b6' }
   
  ];

  const [timers, setTimers] = useState(
    exams.map(() => ({ days: 0, hours: 0, minutes: 0, seconds: 0 }))
  );

  useEffect(() => {
    const interval = setInterval(() => {
      const now = new Date().getTime();
      
      const newTimers = exams.map((exam) => {
        const difference = exam.date - now;

        if (difference > 0) {
          return {
            days: Math.floor(difference / (1000 * 60 * 60 * 24)),
            hours: Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
            minutes: Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60)),
            seconds: Math.floor((difference % (1000 * 60)) / 1000)
          };
        }
        return { days: 0, hours: 0, minutes: 0, seconds: 0 };
      });

      setTimers(newTimers);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div className="container">
      <h1>Odliczanie do Matury 2026</h1>
      {exams.map((exam, index) => (
        <div key={index} className="countdown-card" style={{ borderColor: exam.color }}>
          <h2 style={{ color: exam.color }}>{exam.name}</h2>
          <p className="exam-date">{index === 3 ? '14:00' : '9:00'}</p>
          <div className="timer">
            <div className="time-unit">
              <span className="number">{timers[index].days}</span>
              <span className="label">dni</span>
            </div>
            <div className="time-unit">
              <span className="number">{timers[index].hours}</span>
              <span className="label">godz</span>
            </div>
            <div className="time-unit">
              <span className="number">{timers[index].minutes}</span>
              <span className="label">min</span>
            </div>
            <div className="time-unit">
              <span className="number">{timers[index].seconds}</span>
              <span className="label">sek</span>
            </div>
          </div>
        </div>
      ))}
    </div>
  );
}

export default App;
