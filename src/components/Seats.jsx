// src/components/Seats.jsx
import React, { useState } from 'react';
import './Seats.css'; // We'll add some styles for the seats

const Seats = () => {
  // Initializing an array of 10 seats, all set to true (available)
  const [seats, setSeats] = useState(Array(10).fill(true));

  // Toggle seat availability when clicked
  const handleSeatClick = (index) => {
    const updatedSeats = [...seats];
    updatedSeats[index] = !updatedSeats[index]; // Toggle the availability of the clicked seat
    setSeats(updatedSeats); // Update state with the new seat status
  };

  return (
    <div className="seats-container">
      {seats.map((isAvailable, index) => (
        <div
          key={index}
          className={`seat ${isAvailable ? 'available' : 'booked'}`} 
          onClick={() => handleSeatClick(index)} 
        >
          {index + 1} {}
        </div>
      ))}
    </div>
  );
};

export default Seats;
