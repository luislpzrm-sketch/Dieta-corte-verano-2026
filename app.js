const imageFiles = [
  "assets/02.jpeg",
  "assets/03.jpeg",
  "assets/04.jpeg",
  "assets/05.jpeg",
  "assets/06.jpeg",
  "assets/07.jpeg",
  "assets/08.jpeg",
  "assets/09.jpeg",
  "assets/10.jpeg",
  "assets/WhatsApp Image 2026-07-05 at 11.37.37.jpeg"
];

const galleryMotivation = [
  {
    title: "Piernas con presencia",
    tag: "Dureza",
    phrase: "Ese look denso sale de no fallar: comidas limpias, agua alta y entrenos de pierna hechos aunque no apetezca."
  },
  {
    title: "Abs de corte",
    tag: "Definicion",
    phrase: "Los abdominales no se persiguen con magia: se revelan cuando el deficit, el cardio y los carbos medidos se respetan dia tras dia."
  },
  {
    title: "Pecho lleno, cintura limpia",
    tag: "Volumen futuro",
    phrase: "Primero cortas y dejas la base visible. Luego en volumen, este pecho crece sin perder la cintura porque ya aprendiste control."
  },
  {
    title: "Corte real",
    tag: "Disciplina",
    phrase: "Este nivel de detalle llega cuando no improvisas por la noche. La cena limpia tambien cuenta cuando nadie mira."
  },
  {
    title: "Abdomen seco",
    tag: "Agua y dieta",
    phrase: "Agua, sal controlada, pasos y cero picoteo. Lo que parece estetica es una suma de decisiones pequenas."
  },
  {
    title: "Centro fuerte",
    tag: "Constancia",
    phrase: "Cada comida marcada en la app es una repeticion mas hacia esta cintura. No negocies con el hambre falsa."
  },
  {
    title: "Torso afilado",
    tag: "Corte",
    phrase: "El corte se gana con proteina alta, carbos donde tocan y paciencia. El espejo empieza a pagar cuando sigues aunque tardes."
  },
  {
    title: "Brazos y hombro",
    tag: "Entreno",
    phrase: "Esto no sale solo de levantar pesado: sale de recuperar, comer exacto y llegar al entreno con energia, no con excusas."
  },
  {
    title: "Fisico de referencia",
    tag: "Objetivo",
    phrase: "Este es el recordatorio: hoy defines para verte seco; despues haces volumen para llenar camiseta con una base limpia."
  },
  {
    title: "Base estetica",
    tag: "Septiembre",
    phrase: "No necesitas un dia perfecto. Necesitas repetir el plan suficiente veces como para que el cuerpo no tenga otra opcion."
  }
];

const quotes = [
  "La definicion no va de sufrir: va de no negociar contigo cuando toca cumplir.",
  "Cada tupper cerrado es una decision menos que pelear despues.",
  "Septiembre se gana con dias normales hechos muy bien.",
  "No necesitas motivacion perfecta. Necesitas la siguiente comida hecha."
];

const plans = {
  training: {
    title: "Dia entreno",
    kcal: "2300 kcal",
    macros: "P180 C250 G55",
    meals: [
      {
        time: "07:00",
        title: "Comida 1 Pre-entreno",
        stats: "400 kcal - P30 C50 G9",
        items: ["1 huevo entero + 3 claras", "50g avena integral", "150g fruta: fresas / arandanos / kiwi / naranja", "Cafe solo sin azucar", "500ml agua con limon al despertar"]
      },
      {
        time: "09:30",
        title: "Post-entreno",
        stats: "380 kcal - P33 C55 G3",
        items: ["30g proteina en polvo", "50g harina de arroz Quamtrax", "100g platano", "Creatina 5g"]
      },
      {
        time: "12:00",
        title: "Comida 2 Trabajo",
        stats: "340 kcal - P35 C28 G10",
        items: ["150g pechuga pollo/pavo plancha en tupper", "(rescate) 3 latas atun al natural escurrido", "200g fresas/arandanos o 100g platano o 1 manzana", "15g nueces o almendras crudas sin sal"]
      },
      {
        time: "14:30",
        title: "Comida 3",
        stats: "450 kcal - P45 C60 G13",
        items: ["150g picada vacuno 99% + 3 claras", "Carbo A: 90g arroz blanco crudo", "Carbo B: 270g patata cocida en crudo", "Carbo C: 90g pasta seca", "Verduras libres / Sin aceite", "Omega-3 x2 - Ashwagandha x1 - Berberina 500mg - NAC 300mg"]
      },
      {
        time: "18:30",
        title: "Merienda",
        stats: "230 kcal - P20 C32 G6",
        items: ["1 huevo entero + 2 claras", "45g avena integral"]
      },
      {
        time: "21:00",
        title: "Cena",
        stats: "400 kcal - P47 C25 G14",
        items: ["Proteina A: 180g pechuga pollo plancha", "Proteina B: 180g merluza / lubina / dorada / bacalao", "Proteina C: 180g pechuga pavo", "Carbo A: 40g arroz blanco crudo", "Carbo B: 120g patata cocida", "Verduras libres abundantes / 10ml aceite oliva virgen extra", "Silimarina 240mg - Vitamina D3 4000IU - Ashwagandha x1 - Berberina 500mg - NAC 300mg"]
      },
      {
        time: "22:30",
        title: "Magnesio",
        stats: "175mg x2 HSN",
        items: ["Tomarlo 30 min antes de dormir"]
      }
    ]
  },
  rest: {
    title: "Dia descanso",
    kcal: "1900 kcal",
    macros: "P178 C160 G55",
    meals: [
      {
        time: "08:00",
        title: "Comida 1",
        stats: "380 kcal - P30 C45 G12",
        items: ["1 huevo entero + 3 claras", "50g avena integral", "100g fruta: fresas / arandanos / kiwi", "Cafe solo sin azucar", "500ml agua con limon al despertar"]
      },
      {
        time: "12:00",
        title: "Comida 2",
        stats: "340 kcal - P35 C28 G10",
        items: ["150g pechuga pollo/pavo plancha", "(rescate) 3 latas atun al natural escurrido", "200g fresas/arandanos o 100g platano o 1 manzana", "15g nueces o almendras crudas sin sal", "Creatina 5g"]
      },
      {
        time: "14:30",
        title: "Comida 3",
        stats: "430 kcal - P45 C55 G13",
        items: ["150g picada vacuno 99% + 3 claras", "Carbo A: 65g arroz blanco crudo", "Carbo B: 195g patata cocida en crudo", "Carbo C: 65g pasta seca", "Verduras libres / Sin aceite", "Omega-3 x2 - Ashwagandha x1 - Berberina 500mg - NAC 300mg"]
      },
      {
        time: "18:30",
        title: "Merienda",
        stats: "190 kcal - P20 C22 G6",
        items: ["1 huevo entero + 2 claras", "30g avena integral"]
      },
      {
        time: "21:00",
        title: "Cena",
        stats: "360 kcal - P48 C10 G14",
        items: ["Proteina A: 180g pechuga pollo plancha", "Proteina B: 180g merluza / lubina / dorada / bacalao", "Proteina C: 180g pechuga pavo", "Sin carbo o maximo 30g arroz si hambre extrema", "Verduras libres abundantes / 10ml aceite oliva virgen extra", "Silimarina 240mg - Vitamina D3 4000IU - Ashwagandha x1 - Berberina 500mg - NAC 300mg"]
      },
      {
        time: "22:30",
        title: "Magnesio",
        stats: "175mg x2 HSN",
        items: ["Tomarlo 30 min antes de dormir"]
      }
    ]
  }
};

const stateKey = () => `dietapp-${new Date().toISOString().slice(0, 10)}`;
const $ = (id) => document.getElementById(id);

let state = loadState();

function loadState() {
  const fallback = {
    mode: new Date().getDay() === 0 ? "rest" : "training",
    waterMl: 0,
    hotDay: false,
    checked: {}
  };
  try {
    return { ...fallback, ...JSON.parse(localStorage.getItem(stateKey())) };
  } catch {
    return fallback;
  }
}

function saveState() {
  localStorage.setItem(stateKey(), JSON.stringify(state));
  localStorage.setItem("dietapp-last-complete", JSON.stringify({
    date: new Date().toISOString().slice(0, 10),
    complete: isComplete()
  }));
}

function render() {
  const plan = plans[state.mode];
  $("hero").classList.toggle("training", state.mode === "training");
  $("hero").classList.toggle("rest", state.mode === "rest");
  $("trainingBtn").classList.toggle("active", state.mode === "training");
  $("restBtn").classList.toggle("active", state.mode === "rest");
  $("dayTitle").textContent = plan.title;
  $("calorieTarget").textContent = plan.kcal;
  $("macroTarget").textContent = plan.macros;
  $("planHeading").textContent = plan.title;
  const heroImage = state.mode === "training" ? imageFiles[8] : imageFiles[2];
  $("heroMedia").style.backgroundImage = `url("${heroImage}")`;
  $("motivationQuote").textContent = quotes[new Date().getDate() % quotes.length];
  $("hotDay").checked = state.hotDay;

  renderMeals(plan);
  renderWater();
  renderGallery();
  renderDateProgress();
}

function renderMeals(plan) {
  $("mealList").innerHTML = "";
  plan.meals.forEach((meal, index) => {
    const done = Boolean(state.checked[`${state.mode}-${index}`]);
    const card = document.createElement("article");
    card.className = `meal-card ${done ? "done" : ""}`;
    card.innerHTML = `
      <button class="meal-check" type="button" aria-label="Marcar ${meal.title}">${done ? "OK" : "OK"}</button>
      <div>
        <div class="meal-head">
          <div>
            <div class="meal-time">${meal.time}</div>
            <div class="meal-title">${meal.title}</div>
          </div>
          <div class="meal-macros">${meal.stats}</div>
        </div>
        <ul>${meal.items.map((item) => `<li>${item}</li>`).join("")}</ul>
      </div>
    `;
    card.querySelector("button").addEventListener("click", () => {
      state.checked[`${state.mode}-${index}`] = !done;
      saveState();
      render();
    });
    $("mealList").appendChild(card);
  });

  const total = plan.meals.length;
  const done = plan.meals.filter((_, index) => state.checked[`${state.mode}-${index}`]).length;
  $("mealsDone").textContent = done;
  $("mealsTotal").textContent = total;
  $("mealProgress").style.width = `${Math.round((done / total) * 100)}%`;
  renderStreak(done === total);
}

function renderWater() {
  const goal = state.hotDay ? 4 : 3.5;
  const liters = state.waterMl / 1000;
  $("waterLiters").textContent = liters.toFixed(1);
  $("waterGoal").textContent = goal.toFixed(1);
  $("waterProgress").style.width = `${Math.min(100, Math.round((liters / goal) * 100))}%`;
}

function renderStreak(mealsComplete) {
  const complete = mealsComplete && state.waterMl >= (state.hotDay ? 4000 : 3500);
  $("streakCount").textContent = complete ? "1" : "0";
  $("streakText").textContent = complete ? "Dia cerrado. Manana repites." : "Cierra comidas y agua para sumar.";
}

function renderGallery() {
  $("gallery").innerHTML = imageFiles.map((src, index) => `
    <figure>
      <button type="button" data-gallery-index="${index}" aria-label="Ver foto motivacional ${index + 1}">
        <img src="${src}" alt="Fisico objetivo ${index + 1}" loading="lazy">
      </button>
    </figure>
  `).join("");
  document.querySelectorAll("[data-gallery-index]").forEach((button) => {
    button.addEventListener("click", () => openLightbox(Number(button.dataset.galleryIndex)));
  });
}

function openLightbox(index) {
  const data = galleryMotivation[index];
  $("lightboxImage").src = imageFiles[index];
  $("lightboxImage").alt = data.title;
  $("lightboxTag").textContent = data.tag;
  $("lightboxTitle").textContent = data.title;
  $("lightboxPhrase").textContent = data.phrase;
  $("lightbox").classList.add("open");
  $("lightbox").setAttribute("aria-hidden", "false");
}

function closeLightbox() {
  $("lightbox").classList.remove("open");
  $("lightbox").setAttribute("aria-hidden", "true");
  $("lightboxImage").src = "";
}

function renderDateProgress() {
  const start = new Date("2026-07-05T00:00:00");
  const end = new Date("2026-09-01T00:00:00");
  const today = new Date();
  const progress = ((today - start) / (end - start)) * 100;
  $("dateProgress").style.width = `${Math.max(0, Math.min(100, progress))}%`;
}

function isComplete() {
  const plan = plans[state.mode];
  const mealsComplete = plan.meals.every((_, index) => state.checked[`${state.mode}-${index}`]);
  return mealsComplete && state.waterMl >= (state.hotDay ? 4000 : 3500);
}

$("trainingBtn").addEventListener("click", () => {
  state.mode = "training";
  saveState();
  render();
});

$("restBtn").addEventListener("click", () => {
  state.mode = "rest";
  saveState();
  render();
});

$("waterPlus").addEventListener("click", () => {
  state.waterMl = Math.min(6000, state.waterMl + 250);
  saveState();
  render();
});

$("waterMinus").addEventListener("click", () => {
  state.waterMl = Math.max(0, state.waterMl - 250);
  saveState();
  render();
});

$("hotDay").addEventListener("change", (event) => {
  state.hotDay = event.target.checked;
  saveState();
  render();
});

$("lightboxClose").addEventListener("click", closeLightbox);
$("lightboxBackdrop").addEventListener("click", closeLightbox);
document.addEventListener("keydown", (event) => {
  if (event.key === "Escape") closeLightbox();
});

render();
