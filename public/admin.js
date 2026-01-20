const currentDiv = document.getElementById("current");
const nextBtn = document.getElementById("next");

// Serve next ticket
nextBtn.addEventListener("click", async () => {
  await fetch("/api/next", { method: "POST" });
});

// Live updates
const eventSource = new EventSource("/api/stream");

eventSource.onmessage = (event) => {
  const data = JSON.parse(event.data);
  currentDiv.textContent = data.current;
};
