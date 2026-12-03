/**
 * WildAtlas Explorer — Interactive Species Finder, Navigation & Field Quiz
 */

const SPECIES_DATA = [
  // Mammals
  {
    id: "african-elephant",
    name: "African Savanna Elephant",
    scientific: "Loxodonta africana",
    group: "mammals",
    groupLabel: "Mammal",
    diet: "Herbivore",
    habitat: "Grasslands & Savanna",
    size: "Up to 3.9 m tall",
    description:
      "The largest land animal on Earth. Its muscular trunk has over 40,000 muscles used for breathing, smelling, drinking, and gently picking up tiny twigs.",
    fact: "Large ears act like built-in cooling fans, releasing extra body heat on sunny savanna days."
  },
  {
    id: "red-panda",
    name: "Red Panda",
    scientific: "Ailurus fulgens",
    group: "mammals",
    groupLabel: "Mammal",
    diet: "Omnivore",
    habitat: "Forest & Woodland",
    size: "50–65 cm body",
    description:
      "A nimble, tree-dwelling mammal of misty mountain bamboo forests. It uses a specialized wrist bone like an extra thumb to grip bamboo stems.",
    fact: "Its bushy ringed tail wraps around its face like a warm blanket during chilly mountain nights."
  },
  {
    id: "bottlenose-dolphin",
    name: "Bottlenose Dolphin",
    scientific: "Tursiops truncatus",
    group: "mammals",
    groupLabel: "Mammal",
    diet: "Carnivore",
    habitat: "Ocean & Reef",
    size: "2.5–3.8 m long",
    description:
      "An ocean-dwelling mammal that breathes air through a blowhole on top of its head and communicates with whistles and clicks.",
    fact: "Dolphins rest one half of their brain at a time so they can keep swimming and surfacing for air."
  },
  {
    id: "little-brown-bat",
    name: "Little Brown Bat",
    scientific: "Myotis lucifugus",
    group: "mammals",
    groupLabel: "Mammal",
    diet: "Carnivore",
    habitat: "Forest & Woodland",
    size: "22–27 cm wingspan",
    description:
      "Bats are the only mammals capable of true sustained flight. Their wings are actually stretched skin supported by elongated finger bones.",
    fact: "Using echolocation, a single bat can locate and catch hundreds of mosquitoes in just one hour."
  },

  // Birds
  {
    id: "barn-owl",
    name: "Barn Owl",
    scientific: "Tyto alba",
    group: "birds",
    groupLabel: "Bird",
    diet: "Carnivore",
    habitat: "Grasslands & Savanna",
    size: "80–95 cm wingspan",
    description:
      "A nocturnal hunter with a heart-shaped facial disc that funnels faint sounds straight toward its asymmetrical ears.",
    fact: "Comb-like edges on its primary feathers muffle air turbulence, letting it swoop in near-total silence."
  },
  {
    id: "scarlet-macaw",
    name: "Scarlet Macaw",
    scientific: "Ara macao",
    group: "birds",
    groupLabel: "Bird",
    diet: "Herbivore",
    habitat: "Forest & Woodland",
    size: "81–96 cm long",
    description:
      "A vibrant rainforest parrot with a curved, nut-cracking beak and gripping toes—two pointing forward and two backward—for climbing branches.",
    fact: "Macaws visit riverbanks to nibble mineral-rich clay, which helps neutralize natural toxins in unripe seeds."
  },
  {
    id: "ruby-hummingbird",
    name: "Ruby-throated Hummingbird",
    scientific: "Archilochus colubris",
    group: "birds",
    groupLabel: "Bird",
    diet: "Omnivore",
    habitat: "Forest & Woodland",
    size: "7–9 cm long",
    description:
      "A tiny aerial acrobat that sips flower nectar with a grooved tongue while also snapping up small insects for protein.",
    fact: "It flaps its wings in a figure-eight pattern about 50 times per second, allowing it to hover and even fly backward."
  },
  {
    id: "emperor-penguin",
    name: "Emperor Penguin",
    scientific: "Aptenodytes forsteri",
    group: "birds",
    groupLabel: "Bird",
    diet: "Carnivore",
    habitat: "Polar & Cold",
    size: "1.1–1.3 m tall",
    description:
      "A flightless Antarctic bird whose dense, overlapping waterproof feathers and thick blubber layer keep it warm in freezing seas.",
    fact: "Rather than flying through air, emperor penguins 'fly' underwater, diving deeper than 500 meters to hunt fish and squid."
  },

  // Reptiles
  {
    id: "green-sea-turtle",
    name: "Green Sea Turtle",
    scientific: "Chelonia mydas",
    group: "reptiles",
    groupLabel: "Reptile",
    diet: "Herbivore",
    habitat: "Ocean & Reef",
    size: "1–1.2 m shell",
    description:
      "An ocean-migrating reptile with paddle-like flippers and a streamlined shell. Adult green sea turtles graze mostly on seagrass and algae.",
    fact: "Even after traveling thousands of kilometers, females return to the exact sandy beach where they hatched to lay eggs."
  },
  {
    id: "veiled-chameleon",
    name: "Veiled Chameleon",
    scientific: "Chamaeleo calyptratus",
    group: "reptiles",
    groupLabel: "Reptile",
    diet: "Omnivore",
    habitat: "Forest & Woodland",
    size: "35–60 cm long",
    description:
      "A tree-climbing lizard with independently moving eyes that scan two directions at once and mitten-like feet for clamping onto twigs.",
    fact: "Its color shifts show mood, body temperature, and social signals—not just camouflage—and its sticky tongue rockets out faster than a blink."
  },
  {
    id: "desert-tortoise",
    name: "Mojave Desert Tortoise",
    scientific: "Gopherus agassizii",
    group: "reptiles",
    groupLabel: "Reptile",
    diet: "Herbivore",
    habitat: "Desert & Arid",
    size: "25–36 cm shell",
    description:
      "A rugged land reptile with elephant-like digging legs. It spends up to 95% of its life inside cool underground burrows to escape desert heat.",
    fact: "It can store water inside its body for months and dig shallow basins in sand to catch rare desert rain."
  },
  {
    id: "green-iguana",
    name: "Green Iguana",
    scientific: "Iguana iguana",
    group: "reptiles",
    groupLabel: "Reptile",
    diet: "Herbivore",
    habitat: "Forest & Woodland",
    size: "1.5–2 m long",
    description:
      "A sunlit canopy lizard with a row of dorsal spines and a long, whip-like tail used for balance while climbing high above rivers.",
    fact: "A light-sensing spot on top of its head—called a parietal eye—detects shadows of overhead hawks."
  },

  // Fish
  {
    id: "clownfish",
    name: "Ocellaris Clownfish",
    scientific: "Amphiprion ocellaris",
    group: "fish",
    groupLabel: "Fish",
    diet: "Omnivore",
    habitat: "Ocean & Reef",
    size: "8–11 cm long",
    description:
      "A bright orange-and-white coral reef fish that lives safely inside the stinging tentacles of sea anemones.",
    fact: "A special mucus coating keeps the anemone from stinging the clownfish, while the fish chases away anemone-eating predators."
  },
  {
    id: "manta-ray",
    name: "Oceanic Manta Ray",
    scientific: "Mobula birostris",
    group: "fish",
    groupLabel: "Fish",
    diet: "Carnivore",
    habitat: "Ocean & Reef",
    size: "Up to 7 m wingspan",
    description:
      "A gentle giant cartilaginous fish whose skeleton is made of flexible cartilage rather than heavy bone. It glides gracefully through open oceans.",
    fact: "Curled fins beside its mouth funnel tiny zooplankton into gill plates that strain food from seawater."
  },
  {
    id: "blue-tang",
    name: "Regal Blue Tang",
    scientific: "Paracanthurus hepatus",
    group: "fish",
    groupLabel: "Fish",
    diet: "Herbivore",
    habitat: "Ocean & Reef",
    size: "25–31 cm long",
    description:
      "A vibrant cobalt-blue reef swimmer that nibbles excess algae off coral heads, helping keep coral reefs healthy and sunlit.",
    fact: "Sharp, foldable spines near its tail fin pop out to deter predators if it feels cornered."
  },
  {
    id: "rainbow-trout",
    name: "Rainbow Trout",
    scientific: "Oncorhynchus mykiss",
    group: "fish",
    groupLabel: "Fish",
    diet: "Carnivore",
    habitat: "Freshwater",
    size: "30–60 cm long",
    description:
      "A shimmering freshwater fish native to cold, oxygen-rich streams and lakes, sporting a rose-colored stripe along each side.",
    fact: "Tiny pressure sensors along its lateral line detect ripples from insects landing on the water's surface."
  }
];

const QUIZ_QUESTIONS = [
  {
    question: "Which trait belongs ONLY to birds and no other living animal group?",
    options: [
      "Laying hard-shelled eggs",
      "Growing true feathers",
      "Being warm-blooded",
      "Having wings for flight"
    ],
    correctIndex: 1,
    explanation:
      "Only birds have feathers! Bats (mammals) have wings, reptiles and monotremes lay eggs, and mammals are also warm-blooded."
  },
  {
    question: "Why do reptiles like iguanas and tortoises bask on warm rocks in the morning?",
    options: [
      "To dry off their gills before swimming",
      "Because they are cold-blooded and absorb heat from the sun",
      "To produce milk for their hatchlings",
      "To soften their hollow bones before flying"
    ],
    correctIndex: 1,
    explanation:
      "Reptiles are ectothermic (cold-blooded), meaning their body temperature rises and falls with their surroundings."
  },
  {
    question: "Even though a bottlenose dolphin lives in the ocean, why is it a mammal instead of a fish?",
    options: [
      "It has scales hidden under its skin",
      "It breathes air with lungs, is warm-blooded, and nurses calves with milk",
      "It uses a lateral line to breathe underwater",
      "It lays leathery eggs on coral reefs"
    ],
    correctIndex: 1,
    explanation:
      "Dolphins breathe air through a blowhole into lungs, maintain a steady warm body temperature, and feed their babies milk."
  },
  {
    question: "What special organ lets fish sense water currents, nearby swimmers, and obstacles?",
    options: [
      "The lateral line system",
      "A parietal eye",
      "Hollow air sacs",
      "Echolocation ears"
    ],
    correctIndex: 0,
    explanation:
      "A fish's lateral line is a row of vibration-sensitive pores running along its body that detects tiny movements in the water."
  },
  {
    question: "Which mammal is the ONLY one capable of true, sustained powered flight?",
    options: [
      "Flying squirrel",
      "Red panda",
      "Bat",
      "Emperor penguin"
    ],
    correctIndex: 2,
    explanation:
      "Bats are the only mammals that truly fly using winged hands, whereas flying squirrels only glide between trees."
  }
];

/* --------------------------------------------------------------------------
   Navigation & Active Link Tracking
   -------------------------------------------------------------------------- */
function initNavigation() {
  const toggleBtn = document.getElementById("nav-toggle");
  const nav = document.getElementById("primary-nav");
  const navLinks = Array.from(document.querySelectorAll(".nav-link"));

  if (toggleBtn && nav) {
    toggleBtn.addEventListener("click", () => {
      const isOpen = nav.classList.toggle("is-open");
      toggleBtn.setAttribute("aria-expanded", String(isOpen));
    });

    navLinks.forEach((link) => {
      link.addEventListener("click", () => {
        if (nav.classList.contains("is-open")) {
          nav.classList.remove("is-open");
          toggleBtn.setAttribute("aria-expanded", "false");
        }
      });
    });

    document.addEventListener("keydown", (event) => {
      if (event.key === "Escape" && nav.classList.contains("is-open")) {
        nav.classList.remove("is-open");
        toggleBtn.setAttribute("aria-expanded", "false");
        toggleBtn.focus();
      }
    });
  }

  // Highlight active section on scroll
  const sections = navLinks
    .map((link) => document.querySelector(link.getAttribute("href")))
    .filter(Boolean);

  if ("IntersectionObserver" in window && sections.length > 0) {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const id = `#${entry.target.id}`;
            navLinks.forEach((link) => {
              link.classList.toggle("is-active", link.getAttribute("href") === id);
            });
          }
        });
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: 0 }
    );

    sections.forEach((section) => observer.observe(section));
  }
}

/* --------------------------------------------------------------------------
   Species Card Rendering & Interactive Finder
   -------------------------------------------------------------------------- */
function createSpeciesCard(species, showGroupTag = false) {
  const card = document.createElement("article");
  card.className = "species-card";
  card.dataset.group = species.group;

  const groupTag = showGroupTag
    ? `<span><strong>Group:</strong> ${species.groupLabel}</span>`
    : "";

  card.innerHTML = `
    <div class="species-card-header">
      <div>
        <h3 class="species-name">${species.name}</h3>
        <p class="species-sci">${species.scientific}</p>
      </div>
      <span class="diet-badge">${species.diet}</span>
    </div>
    <div class="species-meta">
      ${groupTag}
      <span><strong>Habitat:</strong> ${species.habitat}</span>
      <span><strong>Size:</strong> ${species.size}</span>
    </div>
    <p class="species-desc">${species.description}</p>
    <p class="species-fact"><strong>Field Fact:</strong> ${species.fact}</p>
  `;
  return card;
}

function renderGroupSpecies() {
  const groups = ["mammals", "birds", "reptiles", "fish"];
  groups.forEach((group) => {
    const container = document.getElementById(`${group}-species-grid`);
    if (!container) return;
    container.innerHTML = "";
    SPECIES_DATA.filter((item) => item.group === group).forEach((item) => {
      container.appendChild(createSpeciesCard(item, false));
    });
  });
}

function initSpeciesFinder() {
  const searchInput = document.getElementById("finder-search");
  const groupSelect = document.getElementById("finder-group");
  const dietSelect = document.getElementById("finder-diet");
  const habitatSelect = document.getElementById("finder-habitat");
  const resetBtn = document.getElementById("finder-reset");
  const resultsGrid = document.getElementById("finder-results");
  const countText = document.getElementById("finder-count");
  const emptyState = document.getElementById("finder-empty");

  if (!resultsGrid || !searchInput) return;

  function applyFilters() {
    const query = searchInput.value.trim().toLowerCase();
    const groupVal = groupSelect.value;
    const dietVal = dietSelect.value;
    const habitatVal = habitatSelect.value;

    const matches = SPECIES_DATA.filter((item) => {
      const matchesGroup = groupVal === "all" || item.group === groupVal;
      const matchesDiet = dietVal === "all" || item.diet === dietVal;
      const matchesHabitat = habitatVal === "all" || item.habitat === habitatVal;
      const searchable = `${item.name} ${item.scientific} ${item.habitat} ${item.diet} ${item.description} ${item.fact}`.toLowerCase();
      const matchesQuery = !query || searchable.includes(query);
      return matchesGroup && matchesDiet && matchesHabitat && matchesQuery;
    });

    resultsGrid.innerHTML = "";
    matches.forEach((item) => {
      resultsGrid.appendChild(createSpeciesCard(item, true));
    });

    const total = SPECIES_DATA.length;
    countText.textContent = `Showing ${matches.length} of ${total} featured species`;
    emptyState.hidden = matches.length > 0;
  }

  [searchInput, groupSelect, dietSelect, habitatSelect].forEach((el) => {
    el.addEventListener("input", applyFilters);
    el.addEventListener("change", applyFilters);
  });

  resetBtn.addEventListener("click", () => {
    searchInput.value = "";
    groupSelect.value = "all";
    dietSelect.value = "all";
    habitatSelect.value = "all";
    applyFilters();
    searchInput.focus();
  });

  applyFilters();
}

/* --------------------------------------------------------------------------
   Field Check Quiz
   -------------------------------------------------------------------------- */
function initQuiz() {
  const progressEl = document.getElementById("quiz-progress-text");
  const scoreEl = document.getElementById("quiz-score-text");
  const questionEl = document.getElementById("quiz-question");
  const optionsEl = document.getElementById("quiz-options");
  const feedbackEl = document.getElementById("quiz-feedback");
  const nextBtn = document.getElementById("quiz-next");
  const restartBtn = document.getElementById("quiz-restart");

  if (!questionEl || !optionsEl) return;

  let currentIdx = 0;
  let score = 0;
  let answered = false;

  function renderQuestion() {
    answered = false;
    const q = QUIZ_QUESTIONS[currentIdx];

    progressEl.textContent = `Question ${currentIdx + 1} of ${QUIZ_QUESTIONS.length}`;
    scoreEl.textContent = `Score: ${score}`;
    questionEl.textContent = q.question;
    feedbackEl.hidden = true;
    feedbackEl.textContent = "";
    nextBtn.hidden = true;
    restartBtn.hidden = true;
    optionsEl.innerHTML = "";

    q.options.forEach((optionText, idx) => {
      const btn = document.createElement("button");
      btn.type = "button";
      btn.className = "quiz-option";
      btn.textContent = optionText;
      btn.addEventListener("click", () => handleAnswer(idx, btn));
      optionsEl.appendChild(btn);
    });
  }

  function handleAnswer(selectedIdx, selectedBtn) {
    if (answered) return;
    answered = true;

    const q = QUIZ_QUESTIONS[currentIdx];
    const buttons = Array.from(optionsEl.querySelectorAll(".quiz-option"));
    const isCorrect = selectedIdx === q.correctIndex;

    if (isCorrect) {
      score += 1;
      selectedBtn.classList.add("is-correct");
    } else {
      selectedBtn.classList.add("is-wrong");
      buttons[q.correctIndex].classList.add("is-correct");
    }

    buttons.forEach((btn) => {
      btn.disabled = true;
    });

    scoreEl.textContent = `Score: ${score}`;
    feedbackEl.hidden = false;
    feedbackEl.innerHTML = `<strong>${isCorrect ? "Spot on!" : "Good try!"}</strong> ${q.explanation}`;

    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      nextBtn.textContent = "Next Question";
      nextBtn.hidden = false;
    } else {
      nextBtn.textContent = "See Final Score";
      nextBtn.hidden = false;
    }
  }

  nextBtn.addEventListener("click", () => {
    if (currentIdx < QUIZ_QUESTIONS.length - 1) {
      currentIdx += 1;
      renderQuestion();
    } else {
      progressEl.textContent = "Quiz Complete!";
      questionEl.textContent = `You scored ${score} out of ${QUIZ_QUESTIONS.length}!`;
      optionsEl.innerHTML = "";
      feedbackEl.hidden = false;
      feedbackEl.textContent =
        score === QUIZ_QUESTIONS.length
          ? "Outstanding naturalist work! You spotted every mammal, bird, reptile, and fish trait."
          : "Great exploring! Scroll back through the field guide anytime to review traits and try again.";
      nextBtn.hidden = true;
      restartBtn.hidden = false;
    }
  });

  restartBtn.addEventListener("click", () => {
    currentIdx = 0;
    score = 0;
    renderQuestion();
  });

  renderQuestion();
}

/* --------------------------------------------------------------------------
   Boot
   -------------------------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", () => {
  initNavigation();
  renderGroupSpecies();
  initSpeciesFinder();
  initQuiz();
});
