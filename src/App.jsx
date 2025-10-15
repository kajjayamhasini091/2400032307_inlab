import React, { useState } from "react";

const events = [
  { date: "2025-10-10", title: "Meeting", description: "Team meeting at 10 am" },
  { date: "2025-10-15", title: "Workshop", description: "React workshop" },
  { date: "2025-10-20", title: "Deadline", description: "Project deadline" },
];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function InteractiveCalendar() {
  const [selectedDate, setSelectedDate] = useState(null);
  const today = new Date();
  const year = today.getFullYear();
  const month = today.getMonth(); // current month 0-11
  const daysInMonth = getDaysInMonth(year, month);

  const handleDateClick = (day) => {
    const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
    setSelectedDate(dateStr);
  };

  const eventsForSelectedDate = events.filter((event) => event.date === selectedDate);

  return (
    <div>
      <h2>Calendar for {today.toLocaleString("default", { month: "long" })} {year}</h2>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(7, 1fr)", gap: "5px", maxWidth: "350px" }}>
        {[...Array(daysInMonth).keys()].map((i) => {
          const day = i + 1;
          const dateStr = `${year}-${String(month + 1).padStart(2, "0")}-${String(day).padStart(2, "0")}`;
          const isSelected = selectedDate === dateStr;
          return (
            <div
              key={day}
              onClick={() => handleDateClick(day)}
              style={{
                padding: "10px",
                cursor: "pointer",
                backgroundColor: isSelected ? "#4caf50" : "#fff",
                color: isSelected ? "#fff" : "#000",
                border: "1px solid #ccc",
                textAlign: "center",
              }}
            >
              {day}
            </div>
          );
        })}
      </div>

      <div style={{ marginTop: "20px" }}>
        {selectedDate ? (
          <>
            <h3>Events for {selectedDate}</h3>
            {eventsForSelectedDate.length ? (
              eventsForSelectedDate.map(({ title, description }, idx) => (
                <div key={idx} style={{ marginBottom: "10px" }}>
                  <strong>{title}</strong>
                  <p>{description}</p>
                </div>
              ))
            ) : (
              <p>No events for this date.</p>
            )}
          </>
        ) : (
          <p>Please select a date to see events.</p>
        )}
      </div>
    </div>
  );
}

export default InteractiveCalendar;
