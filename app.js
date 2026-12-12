// Navegación entre las 3 pantallas
const navButtons = document.querySelectorAll(".nav-btn");
const screens = document.querySelectorAll(".screen");

navButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    const targetId = btn.dataset.screen;

    navButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");

    screens.forEach((sec) => {
      sec.classList.toggle("active", sec.id === targetId);
    });
  });
});

// ==========================================
// PANTALLA 1: JÓVENES EN CELULAR
// ==========================================
const placesData = [
  {
    category: "Aventura",
    emoji: "🏔️",
    title: "Laguna Humantay, Cusco",
    difficulty: "Alta",
    fitnessRequired: true,
    desc: "Caminata de altura hacia una laguna turquesa rodeada de nevados.",
    aiSummary: "Ideal si buscas una foto épica y reto físico en los Andes.",
    aiReason: "Porque filtraste Aventura y es uno de los trekkings más valorados por viajeros jóvenes."
  },
  {
    category: "Aventura",
    emoji: "🪂",
    title: "Parapente en Miraflores, Lima",
    difficulty: "Media",
    fitnessRequired: false,
    desc: "Vuelo sobre el malecón y el océano Pacífico con instructor.",
    aiSummary: "Adrenalina rápida cerca de la ciudad sin caminata pesada.",
    aiReason: "Porque combina aventura y vista al mar en menos de una hora."
  },
  {
    category: "Playa",
    emoji: "🏄",
    title: "Máncora, Piura",
    difficulty: "Baja",
    fitnessRequired: false,
    desc: "Sol todo el año, olas para surfear y ambiente relajado frente al mar.",
    aiSummary: "Perfecta para surf, atardeceres y descanso entre amigos.",
    aiReason: "Porque seleccionaste Playa y tiene agua cálida y buena conexión."
  },
  {
    category: "Comida",
    emoji: " cev ",
    emojiClean: "🍤",
    title: "Ruta de Cevicherías, Callao y Lima",
    difficulty: "Baja",
    fitnessRequired: false,
    desc: "Ceviche fresco, tiraditos y leche de tigre en locales tradicionales.",
    aiSummary: "Un recorrido gastronómico directo a los sabores más intensos del litoral.",
    aiReason: "Porque elegiste Comida y Perú destaca por su cocina marina."
  }
];

let selectedCategory = "Aventura";
let currentPlaceIndex = 0;

const searchInput = document.getElementById("search-input");
const chips = document.querySelectorAll(".chip");
const aiText = document.getElementById("ai-text");
const aiReason = document.getElementById("ai-reason");
const btnWhy = document.getElementById("btn-why");
const btnSwapAi = document.getElementById("btn-swap-ai");

const placeEmoji = document.getElementById("place-emoji");
const placeTitle = document.getElementById("place-title");
const placeDifficulty = document.getElementById("place-difficulty");
const placeDesc = document.getElementById("place-desc");
const placeFitness = document.getElementById("place-fitness");
const btnOtherOption = document.getElementById("btn-other-option");
const btnBook = document.getElementById("btn-book");
const mobileFeedback = document.getElementById("mobile-feedback");

function renderPlace(index) {
  const item = placesData[index % placesData.length];
  placeEmoji.textContent = item.emojiClean || item.emoji;
  placeTitle.textContent = item.title;
  placeDifficulty.textContent = `Dificultad: ${item.difficulty}`;
  placeDesc.textContent = item.desc;
  aiText.textContent = item.aiSummary;
  aiReason.textContent = item.aiReason;
  aiReason.classList.add("hidden");

  if (item.fitnessRequired) {
    placeFitness.classList.remove("hidden");
  } else {
    placeFitness.classList.add("hidden");
  }
}

chips.forEach((chip) => {
  chip.addEventListener("click", () => {
    chips.forEach((c) => c.classList.remove("active"));
    chip.classList.add("active");
    selectedCategory = chip.dataset.category;

    const foundIdx = placesData.findIndex((p) => p.category === selectedCategory);
    if (foundIdx !== -1) {
      currentPlaceIndex = foundIdx;
      renderPlace(currentPlaceIndex);
      mobileFeedback.textContent = `Mostrando opciones de ${selectedCategory}.`;
    }
  });
});

searchInput.addEventListener("input", (e) => {
  const query = e.target.value.trim().toLowerCase();
  if (!query) return;

  const matchIdx = placesData.findIndex(
    (p) =>
      p.title.toLowerCase().includes(query) ||
      p.category.toLowerCase().includes(query) ||
      p.desc.toLowerCase().includes(query)
  );

  if (matchIdx !== -1) {
    currentPlaceIndex = matchIdx;
    renderPlace(currentPlaceIndex);
    mobileFeedback.textContent = `Coincidencia encontrada: ${placesData[matchIdx].title}`;
  }
});

btnWhy.addEventListener("click", () => {
  aiReason.classList.toggle("hidden");
});

btnSwapAi.addEventListener("click", () => {
  currentPlaceIndex = (currentPlaceIndex + 1) % placesData.length;
  renderPlace(currentPlaceIndex);
  mobileFeedback.textContent = "Sugerencia de la IA actualizada.";
});

btnOtherOption.addEventListener("click", () => {
  currentPlaceIndex = (currentPlaceIndex + 1) % placesData.length;
  renderPlace(currentPlaceIndex);
  mobileFeedback.textContent = "Mostrando otra opción disponible.";
});

btnBook.addEventListener("click", () => {
  mobileFeedback.textContent = `¡Reserva iniciada para ${placesData[currentPlaceIndex].title}!`;
});

document.querySelectorAll(".bottom-item").forEach((bItem) => {
  bItem.addEventListener("click", () => {
    document.querySelectorAll(".bottom-item").forEach((el) => el.classList.remove("active"));
    bItem.classList.add("active");
    mobileFeedback.textContent = `Sección "${bItem.dataset.bottom}" activa (disponible sin conexión).`;
  });
});

renderPlace(currentPlaceIndex);

// ==========================================
// PANTALLA 2: FAMILIAS EN COMPUTADORA
// ==========================================
const familyPackages = [
  {
    id: 1,
    name: "Valle Sagrado Familiar",
    transport: "Bus turístico privado",
    hotel: "Hotel Jardín (3 noches)",
    food: "Desayunos y almuerzos",
    activities: "Pisac, Ollantaytambo y tren",
    total: 1450,
    forKids: true,
    company: "Andes Sur Tours",
    month: "Julio"
  },
  {
    id: 2,
    name: "Aventura en Selva Central",
    transport: "Van + lancha",
    hotel: "Eco Lodge (2 noches)",
    food: "Pensión completa",
    activities: "Cataratas y mariposario",
    total: 1100,
    forKids: true,
    company: "Selva Viva Perú",
    month: "Enero"
  },
  {
    id: 3,
    name: "Expedición Cañón del Colca",
    transport: "Bus de altura",
    hotel: "Hostal Mirador (2 noches)",
    food: "Solo desayunos",
    activities: "Mirador del Cóndor y caminata",
    total: 2100,
    forKids: false,
    company: "Rutas del Sur",
    month: "Diciembre"
  }
];

const filterKids = document.getElementById("filter-kids");
const filterBudget = document.getElementById("filter-budget");
const filterMonth = document.getElementById("filter-month");
const packagesTbody = document.getElementById("packages-tbody");
const budgetTotalEl = document.getElementById("budget-total");
const budgetItemsEl = document.getElementById("budget-items");
const btnClearBudget = document.getElementById("btn-clear-budget");

let selectedBudgetPackages = [];

function renderBudgetPanel() {
  const sum = selectedBudgetPackages.reduce((acc, pkg) => acc + pkg.total, 0);
  budgetTotalEl.textContent = `S/ ${sum.toLocaleString("es-PE")}`;

  if (selectedBudgetPackages.length === 0) {
    budgetItemsEl.innerHTML = `<li class="empty-budget">Aún no has agregado paquetes.</li>`;
    return;
  }

  budgetItemsEl.innerHTML = selectedBudgetPackages
    .map(
      (pkg) => `
      <li>
        <span>${pkg.name}</span>
        <strong>S/ ${pkg.total.toLocaleString("es-PE")}</strong>
      </li>
    `
    )
    .join("");
}

function renderPackagesTable() {
  const onlyKids = filterKids.checked;
  const maxBudget = Number(filterBudget.value);
  const selectedMonth = filterMonth.value;

  const filtered = familyPackages.filter((pkg) => {
    const matchKids = !onlyKids || pkg.forKids;
    const matchBudget = pkg.total <= maxBudget;
    const matchMonth = selectedMonth === "Todos" || pkg.month === selectedMonth;
    return matchKids && matchBudget && matchMonth;
  });

  if (filtered.length === 0) {
    packagesTbody.innerHTML = `
      <tr>
        <td colspan="9">No hay paquetes que cumplan con los filtros seleccionados.</td>
      </tr>
    `;
    return;
  }

  packagesTbody.innerHTML = filtered
    .map((pkg) => {
      const blocked = !pkg.forKids;
      return `
        <tr>
          <td><strong>${pkg.name}</strong><br><small>${pkg.month}</small></td>
          <td>${pkg.transport}</td>
          <td>${pkg.hotel}</td>
          <td>${pkg.food}</td>
          <td>${pkg.activities}</td>
          <td><strong>S/ ${pkg.total.toLocaleString("es-PE")}</strong></td>
          <td>${pkg.forKids ? "Sí" : "No"}</td>
          <td>${pkg.company}</td>
          <td>
            <button
              type="button"
              class="btn-primary btn-add-pkg ${blocked ? "btn-disabled" : ""}"
              data-id="${pkg.id}"
              ${blocked ? "disabled aria-disabled='true' title='Bloqueado: no es para niños'" : ""}
            >
              ${blocked ? "Bloqueado" : "Agregar"}
            </button>
          </td>
        </tr>
      `;
    })
    .join("");

  document.querySelectorAll(".btn-add-pkg:not(:disabled)").forEach((btn) => {
    btn.addEventListener("click", () => {
      const id = Number(btn.dataset.id);
      const pkg = familyPackages.find((p) => p.id === id);
      if (pkg && pkg.forKids) {
        selectedBudgetPackages.push(pkg);
        renderBudgetPanel();
      }
    });
  });
}

filterKids.addEventListener("change", renderPackagesTable);
filterBudget.addEventListener("change", renderPackagesTable);
filterMonth.addEventListener("change", renderPackagesTable);

btnClearBudget.addEventListener("click", () => {
  selectedBudgetPackages = [];
  renderBudgetPanel();
});

renderPackagesTable();
renderBudgetPanel();

// ==========================================
// PANTALLA 3: ADULTOS MAYORES
// ==========================================
const BASE_SENIOR_PRICE = 950;
const INSURANCE_PRICE = 80;

const seniorPanel = document.getElementById("senior-panel");
const btnFontPlus = document.getElementById("btn-font-plus");
const btnContrast = document.getElementById("btn-contrast");
const btnListen = document.getElementById("btn-listen");
const insuranceCheckbox = document.getElementById("insurance-checkbox");
const seniorTotalText = document.getElementById("senior-total-text");

const btnSeniorChange = document.getElementById("btn-senior-change");
const btnSeniorConfirm = document.getElementById("btn-senior-confirm");
const btnSendFamily = document.getElementById("btn-send-family");
const btnSpeakConfirm = document.getElementById("btn-speak-confirm");
const voiceConfirmBox = document.getElementById("voice-confirm-box");
const btnVoiceYes = document.getElementById("btn-voice-yes");
const btnVoiceNo = document.getElementById("btn-voice-no");
const seniorStatus = document.getElementById("senior-status");

// Asegura que el seguro inicie sin marcar
insuranceCheckbox.checked = false;

function getSeniorTotal() {
  return BASE_SENIOR_PRICE + (insuranceCheckbox.checked ? INSURANCE_PRICE : 0);
}

function updateSeniorTotal() {
  const total = getSeniorTotal();
  seniorTotalText.innerHTML = `Total a pagar: <strong>S/ ${total.toLocaleString("es-PE")}</strong>`;
}

insuranceCheckbox.addEventListener("change", updateSeniorTotal);

btnFontPlus.addEventListener("click", () => {
  seniorPanel.classList.toggle("large-font");
  seniorStatus.textContent = seniorPanel.classList.contains("large-font")
    ? "Tamaño de letra aumentado."
    : "Tamaño de letra normal.";
});

btnContrast.addEventListener("click", () => {
  seniorPanel.classList.toggle("high-contrast");
  seniorStatus.textContent = seniorPanel.classList.contains("high-contrast")
    ? "Alto contraste activado."
    : "Contraste estándar activado.";
});

btnListen.addEventListener("click", () => {
  const msg = `Paso 2 de 3. Resumen del viaje a Valle Sagrado y Cusco, del 15 al 18 de julio. Total a pagar: ${getSeniorTotal()} soles.`;
  seniorStatus.textContent = `🔊 Leyendo: "${msg}"`;

  if ("speechSynthesis" in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(msg);
    utterance.lang = "es-PE";
    window.speechSynthesis.speak(utterance);
  }
});

btnSeniorChange.addEventListener("click", () => {
  seniorStatus.textContent = "Puedes modificar tus opciones o volver al paso anterior.";
});

btnSeniorConfirm.addEventListener("click", () => {
  voiceConfirmBox.classList.add("hidden");
  seniorStatus.textContent = `✅ Viaje confirmado por S/ ${getSeniorTotal().toLocaleString("es-PE")}.`;
});

btnSendFamily.addEventListener("click", () => {
  seniorStatus.textContent = "📩 Resumen del viaje enviado a tu familia.";
});

btnSpeakConfirm.addEventListener("click", () => {
  voiceConfirmBox.classList.remove("hidden");
  seniorStatus.textContent = "Modo de voz activado: por favor confirma si deseas continuar.";
});

btnVoiceYes.addEventListener("click", () => {
  voiceConfirmBox.classList.add("hidden");
  seniorStatus.textContent = `✅ Confirmación por voz recibida. Reserva lista por S/ ${getSeniorTotal().toLocaleString("es-PE")}.`;
});

btnVoiceNo.addEventListener("click", () => {
  voiceConfirmBox.classList.add("hidden");
  seniorStatus.textContent = "Confirmación por voz cancelada.";
});

updateSeniorTotal();