import { useState } from "react"; // For managing component state
import Calendar from "react-calendar"; // The calendar component
import "react-calendar/dist/Calendar.css"; // Default styling
import "./MyCalendarComponent.css"; // Custom styling

var ValuePiece = Date | null;

var Value = ValuePiece | [ValuePiece, ValuePiece];

function MyCalendarComponent() {
  const [value, onChange] = useState(new Date()); // State to hold selected date

  const selectedDate = new Date(value);
  const month = selectedDate.getMonth() + 1; // Month is 0-indexed, so add 1
  const date = selectedDate.getDate();
  const year = selectedDate.getFullYear();
  const day = selectedDate.getDay();

  const dates = [];
  const lastDayOfMonth = new Date(year, month, 0);
  for (let i = 1; i <= lastDayOfMonth.getDate(); i++) {
    dates.push(new Date(year, month - 1, i));
  }

  // Array of day names for display
  const dayNames = [
    "Sunday",
    "Monday",
    "Tuesday",
    "Wednesday",
    "Thursday",
    "Friday",
    "Saturday",
  ];

  var monthNames = [
    "January",
    "February",
    "March",
    "April",
    "May",
    "June",
    "July",
    "August",
    "September",
    "October",
    "November",
    "December",
  ];
  return (
    <>
      <div className="my-calendar-container">
        <div className="calendar-wrapper">
          <Calendar
            onChange={onChange} // Callback for when a date is selected
            value={value} // The currently selected date
          />
        </div>{" "}
        <div className="date-info-container">
          <h3>
            User selected date ({year} {monthNames[month - 1]} {date},{" "}
            {dayNames[day]})
          </h3>
          <h3>Dates of current month</h3>
          <div className="date-info-box">
            {dates.map((dateObj) => {
              const y = dateObj.getFullYear();
              const m = dateObj.getMonth() + 1;
              const d = dateObj.getDate();
              const dayIdx = dateObj.getDay();
              return (
                <p key={`${y}-${m}-${d}`}>
                  ({y} {monthNames[m - 1]} {d}, {dayNames[dayIdx]})
                </p>
              );
            })}
          </div>
        </div>
      </div>
    </>
  );
}

export default MyCalendarComponent;
//  (2026 January 01, Monday)
