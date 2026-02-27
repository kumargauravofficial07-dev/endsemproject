import { useEffect, useState } from "react";

function WeekView() {
  const [events, setEvents] = useState([]);
  const [weekOffset, setWeekOffset] = useState(0);

  useEffect(() => {
    const savedEvents = JSON.parse(localStorage.getItem("events")) || [];
    setEvents(savedEvents);
  }, []);

  function getWeekDays(offset) {
    const today = new Date();
    const startOfWeek = new Date(today.setDate(today.getDate() - today.getDay() + (offset * 7)));
    const days = [];
    for (let i = 0; i < 7; i++) {
      const d = new Date(startOfWeek);
      d.setDate(startOfWeek.getDate() + i);
      days.push(d);
    }
    return days;
  }

  const currentWeek = getWeekDays(weekOffset);

  return (
    <div style={{padding:"20px"}}>
      <h2>Week View</h2>
      <div style={{display:"flex",justifyContent:"center",gap:"20px",marginBottom:"20px"}}>
        <button 
          onClick={() => setWeekOffset(weekOffset - 1)} 
          style={{padding:"8px 15px",borderRadius:"6px",border:"none",background:"#3498db",color:"white",cursor:"pointer"}}
        >
          Previous Week
        </button>
        <button 
          onClick={() => setWeekOffset(weekOffset + 1)} 
          style={{padding:"8px 15px",borderRadius:"6px",border:"none",background:"#2ecc71",color:"white",cursor:"pointer"}}
        >
          Next Week
        </button>
      </div>
      {currentWeek.map((day, idx) => (
        <div key={idx} style={{margin:"10px 0",padding:"10px",border:"1px solid #ccc",borderRadius:"8px"}}>
          <strong>{day.toDateString()}</strong>
          {events.filter(e => e.date === day.toISOString().split("T")[0]).length === 0 ? (
            <p>No events</p>
          ) : (
            events.filter(e => e.date === day.toISOString().split("T")[0]).map((event, i) => (
              <div key={i} className="event">
                {event.title} – {event.startTime} to {event.endTime}
              </div>
            ))
          )}
        </div>
      ))}
    </div>
  );
}

export default WeekView;