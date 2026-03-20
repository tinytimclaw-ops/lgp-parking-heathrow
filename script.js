// LGP Heathrow-Style Parking with Live Departures

function datePlus(days) {
  const d = new Date();
  d.setDate(d.getDate() + days);
  return d.toISOString().split("T")[0];
}

function defaultInFromOut(outDateStr) {
  const d = new Date(outDateStr);
  d.setDate(d.getDate() + 8);
  return d.toISOString().split("T")[0];
}

let inDateManuallyChanged = false;

// Simulated departures data (in real implementation, fetch from API)
const generateDepartures = () => {
  const destinations = [
    'New York JFK', 'Dubai', 'Los Angeles', 'Singapore', 'Hong Kong',
    'Paris CDG', 'Amsterdam', 'Frankfurt', 'Madrid', 'Rome',
    'Toronto', 'Sydney', 'Tokyo', 'Mumbai', 'Istanbul'
  ];

  const airlines = ['BA', 'AA', 'VS', 'UA', 'QR', 'EK', 'LH', 'AF', 'KL'];
  const terminals = ['T2', 'T3', 'T4', 'T5'];
  const statuses = [
    { label: 'On Time', class: 'status-on-time' },
    { label: 'Boarding', class: 'status-boarding' },
    { label: 'Delayed', class: 'status-delayed' },
    { label: 'Departed', class: 'status-departed' }
  ];

  const flights = [];
  const now = new Date();

  for (let i = 0; i < 12; i++) {
    const time = new Date(now.getTime() + (i * 15 * 60000)); // 15 min intervals
    const hours = time.getHours().toString().padStart(2, '0');
    const minutes = time.getMinutes().toString().padStart(2, '0');

    const airline = airlines[Math.floor(Math.random() * airlines.length)];
    const flightNum = Math.floor(Math.random() * 900) + 100;
    const destination = destinations[Math.floor(Math.random() * destinations.length)];
    const terminal = terminals[Math.floor(Math.random() * terminals.length)];
    const status = statuses[Math.floor(Math.random() * statuses.length)];

    flights.push({
      time: `${hours}:${minutes}`,
      destination,
      flight: `${airline}${flightNum}`,
      terminal,
      status: status.label,
      statusClass: status.class
    });
  }

  return flights;
};

// Render departures board
function renderDepartures() {
  const departuresBody = document.getElementById('departuresBody');
  const flights = generateDepartures();

  departuresBody.innerHTML = flights.map(flight => `
    <div class="board-row">
      <div class="board-cell board-cell-time" data-label="Time">${flight.time}</div>
      <div class="board-cell board-cell-destination" data-label="Destination">${flight.destination}</div>
      <div class="board-cell board-cell-flight" data-label="Flight">${flight.flight}</div>
      <div class="board-cell board-cell-terminal" data-label="Terminal">${flight.terminal}</div>
      <div class="board-cell board-cell-status ${flight.statusClass}" data-label="Status">${flight.status}</div>
    </div>
  `).join('');
}

// Update departures every 30 seconds
function startDeparturesUpdate() {
  renderDepartures();
  setInterval(renderDepartures, 30000);
}

// Initialize
document.addEventListener('DOMContentLoaded', function() {
  // Set default dates
  const outDateInput = document.getElementById('outDate');
  const inDateInput = document.getElementById('inDate');
  outDateInput.value = datePlus(1);
  inDateInput.value = datePlus(9);

  // Auto-recalculate inDate
  outDateInput.addEventListener('change', function() {
    if (!inDateManuallyChanged) {
      inDateInput.value = defaultInFromOut(this.value);
    }
  });

  inDateInput.addEventListener('change', function() {
    inDateManuallyChanged = true;
  });

  // Start departures board
  startDeparturesUpdate();

  // Form submission
  document.getElementById('searchForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const outDate = outDateInput.value;
    const outTime = document.getElementById('outTime').value;
    const inDate = inDateInput.value;
    const inTime = document.getElementById('inTime').value;
    const depart = 'LHR'; // Heathrow

    const urlParams = new URLSearchParams(window.location.search);
    const agent = urlParams.get("agent") || "WY992";
    const flight = urlParams.get("flight") || "default";
    const adcode = urlParams.get("adcode") || "";
    const promotionCode = urlParams.get("promotionCode") || "";

    // Domain resolution (LGP swaps www -> app)
    const host = window.location.host;
    const isLocal = host.startsWith("127") || host.includes("github.io");
    const basedomain = isLocal ? "www.holidayextras.com" : host.replace("www", "app");

    // URL-encode times
    const outTimeEncoded = outTime.replace(":", "%3A");
    const inTimeEncoded = inTime.replace(":", "%3A");

    // Build search URL
    const searchUrl = `https://${basedomain}/static/?selectProduct=cp&#/categories?agent=${agent}&ppts=&customer_ref=&lang=en&adults=2&depart=${depart}&terminal=&arrive=&flight=${flight}&in=${inDate}&out=${outDate}&park_from=${outTimeEncoded}&park_to=${inTimeEncoded}&filter_meetandgreet=&filter_parkandride=&children=0&infants=0&redirectReferal=carpark&from_categories=true&adcode=${adcode}&promotionCode=${promotionCode}`;

    window.location.href = searchUrl;
  });
});
