const currentDiv = document.getElementById("current");
const myTicket = document.getElementById("myTicket");
const takeTicketBtn = document.getElementById("takeTicket");

// Take ticket
takeTicketBtn.addEventListener("click", async () => {
  const res = await fetch("/api/ticket", { method: "POST" });
  const data = await res.json();
  myTicket.textContent = `Your ticket number is ${data.ticket}`;
});

// Listen for live updates
const eventSource = new EventSource("/api/stream");

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  currentDiv.textContent = data.current;
};
