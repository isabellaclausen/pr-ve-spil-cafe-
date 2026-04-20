const games = [
  {
    title: "Ludo",
    players: [2, 4],
    time: 30,
    age: 6,
    rating: 6.2,
    year: 1800,
    description:
      "Det klassiske familiespil hvor brikkerne skal hele vejen hjem først. Simpelt, hyggeligt og perfekt til alle aldre.",
    locations: ["Aarhus", "Aalborg", "Odense", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1610890716171-6b1bb98ffd09?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "UNO",
    players: [2, 10],
    time: 20,
    age: 7,
    rating: 7.0,
    year: 1971,
    description:
      "Et hurtigt og kaotisk kortspil med farver, specialkort og masser af hævn. Let at lære og altid sjovt.",
    locations: ["Aarhus", "Odense", "Kolding"],
    image:
      "https://encrypted-tbn1.gstatic.com/shopping?q=tbn:ANd9GcS5X49SW3ZBPqxuIMYx-_3rQNRs4YsmlzCNvB3gZxSTkIPZl6wfS0X0WhXUVB4KqsVneYnjYcS4flMsBL0ZrtctthOUiy9pvzZ4CY3yt1PHCi4j99QAAJq7VDvSYzLPZRgato7MjJA&usqp=CAc",
  },
  {
    title: "Partners",
    players: [4, 4],
    time: 45,
    age: 8,
    rating: 7.8,
    year: 1998,
    description:
      "Et populært dansk holdspil med kort, taktik og samarbejde. En moderne klassiker i mange hjem.",
    locations: ["Aarhus", "Aalborg", "Odense"],
    image: "https://spilregler.dk/wp-content/uploads/2018/12/Partners.png",
  },
  {
    title: "Catan",
    players: [3, 4],
    time: 75,
    age: 10,
    rating: 7.9,
    year: 1995,
    description:
      "Byg veje, byer og bosættelser, og byt ressourcer med de andre spillere i denne moderne brætspilsklassiker.",
    locations: ["Aarhus", "Aalborg", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Ticket to Ride",
    players: [2, 5],
    time: 60,
    age: 8,
    rating: 7.7,
    year: 2004,
    description:
      "Saml togkort og byg jernbaneruter på tværs af kortet. Nemt at lære og virkelig godt for både nye og erfarne spillere.",
    locations: ["Aarhus", "Odense"],
    image:
      "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Sequence",
    players: [2, 12],
    time: 30,
    age: 7,
    rating: 7.1,
    year: 1982,
    description:
      "En blanding af kortspil og strategi, hvor det gælder om at lave rækker på spillepladen før modstanderne.",
    locations: ["Aarhus", "Aalborg", "Odense", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1553481187-be93c21490a9?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Matador",
    players: [2, 6],
    time: 90,
    age: 8,
    rating: 6.5,
    year: 1936,
    description:
      "Den danske favorit med ejendomme, husleje og store handler. Skab dit imperium og send de andre konkurs.",
    locations: ["Aalborg", "Odense", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1517248135467-4c7edcad34c4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Skak",
    players: [2, 2],
    time: 45,
    age: 8,
    rating: 8.4,
    year: 1475,
    description:
      "Det tidløse strategispil for to spillere. Hver brik tæller, og det handler om at tænke flere træk frem.",
    locations: ["Aarhus", "Aalborg"],
    image:
      "https://images.unsplash.com/photo-1580541832626-2a7131ee809f?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Backgammon",
    players: [2, 2],
    time: 30,
    age: 8,
    rating: 7.3,
    year: 1646,
    description:
      "Et klassisk spil med terninger, positionering og timing. Hurtigt at spille, men med masser af dybde.",
    locations: ["Aarhus", "Odense", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1609710228159-0fa9bd7c0827?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Yatzy",
    players: [2, 6],
    time: 20,
    age: 6,
    rating: 6.8,
    year: 1956,
    description:
      "Slå terninger og jagt de bedste kombinationer. Et simpelt og vanedannende spil for hele familien.",
    locations: ["Aarhus", "Aalborg", "Odense", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1528819622765-d6bcf132f793?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Rummikub",
    players: [2, 4],
    time: 40,
    age: 7,
    rating: 7.4,
    year: 1977,
    description:
      "Tal, serier og kombinationer i et hurtigt tænkespil, hvor overblik og timing er nøglen til sejr.",
    locations: ["Aarhus", "Aalborg", "Kolding"],
    image:
      "https://images.unsplash.com/photo-1515879218367-8466d910aaa4?auto=format&fit=crop&w=900&q=80",
  },
  {
    title: "Risk",
    players: [2, 6],
    time: 120,
    age: 10,
    rating: 7.2,
    year: 1959,
    description:
      "Verdensherredømme, alliancer og angreb. Et klassisk strategispil med store ambitioner og store nederlag.",
    locations: ["Aalborg", "Odense"],
    image:
      "https://images.unsplash.com/photo-1542751110-97427bbecf20?auto=format&fit=crop&w=900&q=80",
  },
];

const gamesGrid = document.getElementById("gamesGrid");
const searchInput = document.getElementById("searchInput");
const locationFilter = document.getElementById("locationFilter");
const playersFilter = document.getElementById("playersFilter");
const timeFilter = document.getElementById("timeFilter");
const sortFilter = document.getElementById("sortFilter");
const resultCount = document.getElementById("resultCount");
const template = document.getElementById("gameCardTemplate");

function getLocationClass(index) {
  const classes = ["blue", "green", "purple", "orange"];
  return classes[index % classes.length];
}

function createCard(game) {
  const clone = template.content.cloneNode(true);

  const image = clone.querySelector(".card-image");
  const title = clone.querySelector(".game-title");
  const players = clone.querySelector(".players");
  const time = clone.querySelector(".time");
  const age = clone.querySelector(".age");
  const description = clone.querySelector(".game-description");
  const scoreTag = clone.querySelector(".score-tag");
  const yearTag = clone.querySelector(".year-tag");
  const locationsWrap = clone.querySelector(".locations");

  image.src = game.image;
  image.alt = game.title;
  title.textContent = game.title;
  players.textContent = `👥 ${game.players[0]}–${game.players[1]}`;
  time.textContent = `🕒 ${game.time} min`;
  age.textContent = `🧒 ${game.age}+`;
  description.textContent = game.description;
  scoreTag.textContent = `★ ${game.rating}`;
  yearTag.textContent = game.year;

  game.locations.forEach((location, index) => {
    const pill = document.createElement("span");
    pill.className = `location-pill ${getLocationClass(index)}`;
    pill.textContent = location;
    locationsWrap.appendChild(pill);
  });

  return clone;
}

function filterGames() {
  const search = searchInput.value.toLowerCase().trim();
  const location = locationFilter.value;
  const minPlayers = playersFilter.value;
  const maxTime = timeFilter.value;
  const sort = sortFilter.value;

  let filtered = games.filter((game) => {
    const matchesSearch =
      game.title.toLowerCase().includes(search) ||
      game.description.toLowerCase().includes(search);

    const matchesLocation =
      location === "all" || game.locations.includes(location);

    const matchesPlayers =
      minPlayers === "all" || game.players[1] >= Number(minPlayers);

    const matchesTime = maxTime === "all" || game.time <= Number(maxTime);

    return matchesSearch && matchesLocation && matchesPlayers && matchesTime;
  });

  filtered.sort((a, b) => {
    if (sort === "rating") return b.rating - a.rating;
    if (sort === "year") return b.year - a.year;
    if (sort === "time") return a.time - b.time;
    return a.title.localeCompare(b.title, "da");
  });

  renderGames(filtered);
}

function renderGames(list) {
  gamesGrid.innerHTML = "";
  resultCount.textContent = list.length;

  if (!list.length) {
    const empty = document.createElement("div");
    empty.className = "empty-state";
    empty.innerHTML = `
      <h3>Ingen spil matcher dine filtre</h3>
      <p>Prøv at ændre søgning eller vælg færre filtre.</p>
    `;
    gamesGrid.appendChild(empty);
    return;
  }

  list.forEach((game) => {
    gamesGrid.appendChild(createCard(game));
  });
}

[searchInput, locationFilter, playersFilter, timeFilter, sortFilter].forEach(
  (el) => {
    el.addEventListener("input", filterGames);
    el.addEventListener("change", filterGames);
  },
);

renderGames(games);
