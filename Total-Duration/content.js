function timeToSeconds(time) {
  const parts = time.split(':').map(Number);

  if (parts.length === 2) return parts[0] * 60 + parts[1];
  if (parts.length === 3) return parts[0] * 3600 + parts[1] * 60 + parts[2];

  return 0;
}

function formatTime(seconds) {
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  const s = seconds % 60;

  return `${h}h ${m}m ${s}s`;
}

function createDisplay(total) {
  let box = document.getElementById("yt-total-time");

  if (!box) {
    box = document.createElement("div");
    box.id = "yt-total-time";

    box.style.position = "fixed";
    box.style.bottom = "20px";
    box.style.right = "20px";
    box.style.background = "black";
    box.style.color = "white";
    box.style.padding = "10px 15px";
    box.style.borderRadius = "10px";
    box.style.zIndex = "9999";
    box.style.fontSize = "14px";

    document.body.appendChild(box);
  }

  box.textContent = "Total: " + formatTime(total);
}

function calculateTotal() {
    const elements = Array.from(
    document.querySelectorAll('.yt-badge-shape__text')
    ).filter(el => el.offsetParent !== null); // only visible

    const uniqueTimes = [...new Set(
  elements.map(el => el.textContent.trim())
)];

    

const total = uniqueTimes
  .filter(t => t.includes(':'))
  .reduce((sum, t) => sum + timeToSeconds(t), 0);
  createDisplay(total);
}

// Recalculate every few seconds (YouTube is dynamic)
setInterval(calculateTotal, 3000);