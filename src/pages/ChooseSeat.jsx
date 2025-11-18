import React, { useState } from "react";

const rows = ["A", "B", "C", "D", "E", "F", "G", "H"];
const cols = 12;

const generateSeats = () => {
  const seats = [];
  for (let r = 0; r < rows.length; r++) {
    for (let c = 1; c <= cols; c++) {
      const seatNo = `${rows[r]}${String(c).padStart(2, "0")}`;
      seats.push({ seatNo, taken: Math.random() < 0.2 }); // Random taken
    }
  }
  return seats;
};

export default function ChooseSeats() {
  const [seats, setSeats] = useState(generateSeats());
  const [selected, setSelected] = useState([]);

  const toggleSeat = (seatNo) => {
    const seat = seats.find((s) => s.seatNo === seatNo);
    if (seat.taken) return;
    setSelected((prev) =>
      prev.includes(seatNo)
        ? prev.filter((s) => s !== seatNo)
        : [...prev, seatNo]
    );
  };

  return (
    <div className="min-h-screen bg-gray-900 text-white p-4 md:p-8 flex flex-col md:flex-row gap-8">
      {/* Movie Info */}
      <div className="md:w-1/3 flex flex-col items-center">
        <img
          src="/ghost-shell.jpg" // use your image path
          alt="movie poster"
          className="w-full rounded-lg mb-4"
        />
        <h2 className="text-xl font-bold mb-2">Ghost in the Shell</h2>
        <p className="text-gray-400">Genre: Action, Sci-Fi</p>
        <p className="text-gray-400">Duration: 106 min | PG-13</p>
        <p className="text-gray-400 mt-2">Director: Rupert Sanders</p>
        <p className="text-gray-400">
          Stars: Scarlett Johansson, Pilou Asbæk
        </p>
      </div>

      {/* Seat Map */}
      <div className="md:w-2/3">
        <h3 className="text-lg font-semibold mb-4">Choose your seat</h3>
        <div className="grid grid-cols-12 gap-2">
          {seats.map((seat) => (
            <div
              key={seat.seatNo}
              className={`text-xs md:text-sm flex items-center justify-center aspect-square rounded-md cursor-pointer border
                ${
                  seat.taken
                    ? "bg-red-500 text-white cursor-not-allowed"
                    : selected.includes(seat.seatNo)
                    ? "bg-green-500"
                    : "bg-gray-700 hover:bg-gray-600"
                }`}
              onClick={() => toggleSeat(seat.seatNo)}
            >
              {seat.seatNo}
            </div>
          ))}
        </div>

        {/* Selected */}
        <div className="mt-6 text-sm">
          <strong>Selected Seats:</strong>{" "}
          {selected.length > 0 ? selected.join(", ") : "None"}
        </div>

        {/* Legends */}
        <div className="flex gap-4 mt-4 text-sm">
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-green-500 rounded-sm" /> Selected
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-gray-700 rounded-sm" /> Available
          </div>
          <div className="flex items-center gap-2">
            <div className="w-4 h-4 bg-red-500 rounded-sm" /> Taken
          </div>
        </div>
      </div>
    </div>
  );
}
