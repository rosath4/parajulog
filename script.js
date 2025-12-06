// Smooth scroll para âncoras
document.querySelectorAll('a[href^="#"]').forEach((link) => {
  link.addEventListener("click", function (e) {
    const targetId = this.getAttribute("href");
    if (targetId.length > 1) {
      e.preventDefault();
      const targetEl = document.querySelector(targetId);
      if (targetEl) {
        window.scrollTo({
          top: targetEl.offsetTop - 80,
          behavior: "smooth",
        });
      }
    }
  });
});

// Ano dinâmico no rodapé
const yearSpan = document.getElementById("year");
if (yearSpan) {
  yearSpan.textContent = new Date().getFullYear();
}

// Menu mobile
const navToggle = document.querySelector(".nav-toggle");
const mainNav = document.querySelector(".main-nav");

if (navToggle && mainNav) {
  navToggle.addEventListener("click", () => {
    mainNav.classList.toggle("open");
  });

  mainNav.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => mainNav.classList.remove("open"));
  });
}

// Acordeão (regras e FAQ)
function setupAccordion(accordionId) {
  const accordion = document.getElementById(accordionId);
  if (!accordion) return;

  accordion.querySelectorAll(".accordion-item").forEach((item) => {
    const header = item.querySelector(".accordion-header");
    const body = item.querySelector(".accordion-body");

    header.addEventListener("click", () => {
      const isOpen = item.classList.contains("open");
      // fecha todos
      accordion.querySelectorAll(".accordion-item").forEach((i) => {
        i.classList.remove("open");
        const b = i.querySelector(".accordion-body");
        b.style.maxHeight = null;
      });

      if (!isOpen) {
        item.classList.add("open");
        body.style.maxHeight = body.scrollHeight + "px";
      }
    });
  });
}

setupAccordion("rulesAccordion");
setupAccordion("faqAccordion");

// CALENDÁRIO DE DISPONIBILIDADE
const calendarGrid = document.getElementById("calendarGrid");
const calendarMonthYear = document.getElementById("calendarMonthYear");
const prevMonthBtn = document.getElementById("prevMonth");
const nextMonthBtn = document.getElementById("nextMonth");
const selectedInfo = document.getElementById("selectedInfo");
const whatsappDateBtn = document.getElementById("whatsappDateBtn");

// Datas de exemplo indisponíveis (ajuste conforme sua realidade)
const unavailableDates = [
  "2025-12-24",
  "2025-12-25",
  "2025-12-31",
  "2026-01-01",
];
let currentDate = new Date();
let selectedDate = null;

function formatDateISO(date) {
  return date.toISOString().split("T")[0];
}

function formatDateBR(date) {
  return date.toLocaleDateString("pt-BR", {
    day: "2-digit",
    month: "2-digit",
    year: "numeric",
  });
}

function renderCalendar(date) {
  if (!calendarGrid || !calendarMonthYear) return;

  calendarGrid.innerHTML = "";
  const year = date.getFullYear();
  const month = date.getMonth();

  const firstDayOfMonth = new Date(year, month, 1);
  const lastDayOfMonth = new Date(year, month + 1, 0);
  const firstWeekDay = firstDayOfMonth.getDay(); // 0 Domingo

  const monthName = date.toLocaleDateString("pt-BR", {
    month: "long",
    year: "numeric",
  });
  calendarMonthYear.textContent =
    monthName.charAt(0).toUpperCase() + monthName.slice(1);

  const weekDays = ["D", "S", "T", "Q", "Q", "S", "S"];

  weekDays.forEach((d) => {
    const headerCell = document.createElement("div");
    headerCell.className = "calendar-day-header";
    headerCell.textContent = d;
    calendarGrid.appendChild(headerCell);
  });

  for (let i = 0; i < firstWeekDay; i++) {
    const emptyCell = document.createElement("div");
    emptyCell.className = "calendar-day empty";
    calendarGrid.appendChild(emptyCell);
  }

  for (let day = 1; day <= lastDayOfMonth.getDate(); day++) {
    const cellDate = new Date(year, month, day);
    const iso = formatDateISO(cellDate);
    const cell = document.createElement("div");
    cell.className = "calendar-day";
    cell.textContent = day;

    const isUnavailable = unavailableDates.includes(iso);
    if (isUnavailable) {
      cell.classList.add("unavailable");
    } else {
      cell.classList.add("available");
      cell.addEventListener("click", () => handleDateClick(cellDate, cell));
    }

    if (selectedDate && formatDateISO(selectedDate) === iso) {
      cell.classList.add("selected");
    }

    calendarGrid.appendChild(cell);
  }
}

function handleDateClick(date, cell) {
  const iso = formatDateISO(date);
  if (unavailableDates.includes(iso)) return;

  selectedDate = date;

  document
    .querySelectorAll(".calendar-day.selected")
    .forEach((el) => el.classList.remove("selected"));

  cell.classList.add("selected");

  if (selectedInfo) {
    selectedInfo.innerHTML =
      "<p>Data selecionada: <strong>" +
      formatDateBR(date) +
      "</strong>. Clique no botão abaixo para consultar essa data no WhatsApp.</p>";
  }

  if (whatsappDateBtn) {
    whatsappDateBtn.disabled = false;
  }
}

if (prevMonthBtn && nextMonthBtn) {
  prevMonthBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() - 1);
    renderCalendar(currentDate);
  });

  nextMonthBtn.addEventListener("click", () => {
    currentDate.setMonth(currentDate.getMonth() + 1);
    renderCalendar(currentDate);
  });
}

if (whatsappDateBtn) {
  whatsappDateBtn.addEventListener("click", () => {
    if (!selectedDate) return;
    const br = formatDateBR(selectedDate);
    const text = `Olá, gostaria de consultar a disponibilidade e valores para a data ${br} na Paraju Cabin.`;
    const encodedText = encodeURIComponent(text);
    const url = `https://wa.me/5527996547667?text=${encodedText}`;
    window.open(url, "_blank");
  });
}

// GALERIA POPUP
const openGallery = document.getElementById("openGallery");
const closeGallery = document.getElementById("closeGallery");
const galleryPopup = document.getElementById("galleryPopup");

if (openGallery && closeGallery && galleryPopup) {
  openGallery.addEventListener("click", () => {
    galleryPopup.classList.add("open");
  });

  closeGallery.addEventListener("click", () => {
    galleryPopup.classList.remove("open");
  });

  galleryPopup.addEventListener("click", (e) => {
    if (e.target === galleryPopup) {
      galleryPopup.classList.remove("open");
    }
  });
}


// Renderiza calendário inicial
if (calendarGrid && calendarMonthYear) {
  renderCalendar(currentDate);
}
