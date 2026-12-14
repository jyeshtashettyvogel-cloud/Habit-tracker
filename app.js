const STORAGE_KEY = "habits";

const form = document.getElementById("habit-form");
const input = document.getElementById("habit-input");
const typeSelect = document.getElementById("habit-type");
const list = document.getElementById("habit-list");
const emptyMsg = document.getElementById("empty");
const summary = document.getElementById("summary");
const dateText = document.getElementById("today-date");

// Each habit: { id, name, type ("good" or "bad"), doneOn } where doneOn is the date (YYYY-MM-DD) it was last checked off
let habits = load();

function load() {
  try {
    const data = JSON.parse(localStorage.getItem(STORAGE_KEY));
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

function save() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

// Today's date in your own time zone, like "2026-12-14"
function today() {
  const d = new Date();
  const month = String(d.getMonth() + 1).padStart(2, "0");
  const day = String(d.getDate()).padStart(2, "0");
  return `${d.getFullYear()}-${month}-${day}`;
}

function render() {
  const todayKey = today();
  list.innerHTML = "";
  emptyMsg.hidden = habits.length > 0;

  dateText.textContent = new Date().toLocaleDateString(undefined, {
    weekday: "long", month: "long", day: "numeric"
  });

  const doneCount = habits.filter((h) => h.doneOn === todayKey).length;
  summary.textContent = habits.length
    ? `${doneCount} of ${habits.length} done`
    : "";

  habits.forEach((habit) => {
    const isDone = habit.doneOn === todayKey;

    const li = document.createElement("li");
    if (isDone) li.classList.add("done");

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = isDone;
    checkbox.setAttribute("aria-label", "Done today");
    checkbox.addEventListener("change", () => {
      habit.doneOn = checkbox.checked ? todayKey : null;
      save();
      render();
    });

    const name = document.createElement("span");
    // Habits saved before this change have no type, so they count as good
    name.className = habit.type === "bad" ? "name bad" : "name good";
    name.textContent = habit.name;

    const del = document.createElement("button");
    del.className = "delete";
    del.textContent = "Delete";
    del.addEventListener("click", () => {
      habits = habits.filter((h) => h.id !== habit.id);
      save();
      render();
    });

    li.append(checkbox, name, del);
    list.appendChild(li);
  });
}

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const value = input.value.trim();
  if (!value) return;
  habits.push({ id: Date.now(), name: value, type: typeSelect.value, doneOn: null });
  save();
  render();
  input.value = "";
  input.focus();
});

render();

// Dark mode: remember the choice in localStorage under "theme"
const themeButton = document.getElementById("theme-toggle");

function applyTheme(theme) {
  document.body.classList.toggle("dark", theme === "dark");
  themeButton.textContent = theme === "dark" ? "Light mode" : "Dark mode";
}

themeButton.addEventListener("click", () => {
  const next = document.body.classList.contains("dark") ? "light" : "dark";
  localStorage.setItem("theme", next);
  applyTheme(next);
});

applyTheme(localStorage.getItem("theme"));
