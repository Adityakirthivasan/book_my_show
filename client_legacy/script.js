const socket = io("http://localhost:3000");

const seatsDiv = document.getElementById("seats");
let selectedSeat = null;
let seats = [];

// Fetch seats from backend first
async function fetchSeats() {
  const res = await fetch("http://localhost:3000/seats");
  seats = await res.json();
  renderSeats();
}

function renderSeats() {
  seatsDiv.innerHTML = "";
  seats.forEach((seat) => {
    const div = document.createElement("div");
    div.innerText = seat.seatNumber;
    div.classList.add("seat", seat.status.toLowerCase());

    if (seat.status === "AVAILABLE") {
      div.onclick = () => selectSeat(seat.id);
    }

    if (seat.id === selectedSeat) div.classList.add("selected");
    seatsDiv.appendChild(div);
  });
}

function selectSeat(seatId) {
  selectedSeat = seatId;
  socket.emit("lock-seat", seatId);
}

document.getElementById("confirm").onclick = () => {
  if (!selectedSeat) return alert("Select a seat first");
  socket.emit("confirm-seat", selectedSeat);
  selectedSeat = null;
};

document.getElementById("cancel").onclick = () => {
  if (!selectedSeat) return;
  socket.emit("unlock-seat", selectedSeat);
  selectedSeat = null;
};

// Real-time updates
socket.on("seat-update", (updatedSeats) => {
  seats = updatedSeats;
  renderSeats();
});

socket.on("seat-error", (msg) => alert(msg));

fetchSeats();
