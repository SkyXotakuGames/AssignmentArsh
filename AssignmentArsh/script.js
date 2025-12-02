function updateClock() {
  const now = new Date();

  let h = now.getHours();
  let m = now.getMinutes().toString().padStart(2, "0");
  let s = now.getSeconds().toString().padStart(2, "0");

  let ampm = h >= 12 ? "PM" : "AM";

  // Convert to 12-hour format
  h = h % 12;
  h = h ? h : 12; // if 0 -> 12
  h = h.toString().padStart(2, "0");

  document.getElementById("hours").textContent = h;
  document.getElementById("minutes").textContent = m;
  document.getElementById("seconds").textContent = s;

  // Insert AM/PM
  let ampmElement = document.getElementById("ampm");

  if (!ampmElement) {
    ampmElement = document.createElement("div");
    ampmElement.id = "ampm";
    document.querySelector(".clock-container").appendChild(ampmElement);
  }

  ampmElement.textContent = ampm;
}

setInterval(updateClock, 1000);
updateClock();
