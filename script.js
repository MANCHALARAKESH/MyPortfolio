// Theme toggle (light / dark)
const toggle = document.getElementById("theme-toggle");
const root = document.documentElement;
const currentTheme = localStorage.getItem("theme") || "light";

if (currentTheme === "dark") {
  document.documentElement.setAttribute("data-theme", "dark");
  toggle.textContent = "☀️";
}

toggle.addEventListener("click", () => {
  const isDark = document.documentElement.getAttribute("data-theme") === "dark";
  if (isDark) {
    document.documentElement.removeAttribute("data-theme");
    localStorage.setItem("theme", "light");
    toggle.textContent = "🌙";
  } else {
    document.documentElement.setAttribute("data-theme", "dark");
    localStorage.setItem("theme", "dark");
    toggle.textContent = "☀️";
  }
});

// Footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple contact form validation & mock submit
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const name = form.name.value.trim();
  const email = form.email.value.trim();
  const message = form.message.value.trim();

  if (!name || !email || !message) {
    status.textContent = "Please fill in all fields.";
    status.style.color = "crimson";
    return;
  }
  // Very basic email pattern check
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailPattern.test(email)) {
    status.textContent = "Enter a valid email.";
    status.style.color = "crimson";
    return;
  }

  // Simulate send
  status.textContent = "Sending...";
  status.style.color = "black";
  setTimeout(() => {
    status.textContent = "Message sent! I'll get back to you soon.";
    status.style.color = "green";
    form.reset();
  }, 1000);
});
