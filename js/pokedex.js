// Étape 2 : la liste, la recherche, le tri et la fiche détaillée.
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile. Les fonctions à écrire sont rangées dans cet ordre.
// Chaque fonction a sa spécification juste au-dessus d'elle : ce qu'elle reçoit, ce qu'elle renvoie
// ou ce qu'elle fait (avec le HTML à fabriquer) et ses règles. La page de l'étape 2 dit pourquoi elle
// existe, comment la découper et comment vérifier qu'elle marche. Le CSS est déjà écrit : avec les
// bonnes balises et les bonnes classes, tes éléments sont stylés tout seuls.

/**
 * Les 151 Pokémon propres de l'étape 1.
 * Ici, le tableau est vide : c'est main.js qui le remplit au démarrage, avec
 *   allPokemons = await loadPokedex();
 * Les fichiers JavaScript d'une même page partagent leurs variables globales : main.js peut donc
 * remplir cette variable, et tes fonctions la lisent une fois la page chargée.
 * Vérifie-le : dans la console de index.html, tape allPokemons.length (151).
 */
let allPokemons = [];

/**
 * Les critères choisis par l'utilisateur : ce qu'il cherche, et comment il trie.
 * setupList les met à jour, getVisiblePokemons s'en sert pour calculer la liste à afficher.
 */
const criteria = {
  query: '', // le texte tapé dans la recherche, "" au départ
  sort: 'number', // 'number' (par numéro) ou 'name' (par nom)
};

/** Le Pokémon affiché dans la fiche détaillée (null tant qu'aucune fiche n'est ouverte). */
let currentPokemon = null;

// Les éléments de la page dont tu as besoin, déjà récupérés une fois pour toutes : utilise-les.
const listElement = document.querySelector('#pokemon-list'); // la liste des cartes (<ul>)
const listStatus = document.querySelector('#list-status'); // le message sous la liste
const searchInput = document.querySelector('#search'); // le champ de recherche
const sortButton = document.querySelector('#sort'); // le bouton de tri (# ou A)


function createCard(pokemon) {
  const li = document.createElement('li');
  const button = document.createElement('button');
  const numberSpan = document.createElement('span');
  const image = document.createElement('img');
  const nameSpan = document.createElement('span');

  button.type = 'button';
  button.classList.add('card');
  button.setAttribute('data-id', pokemon.id);

  numberSpan.classList.add('card-number');
  numberSpan.textContent = `#${pokemon.number}`;

  image.classList.add('card-image');
  image.src = pokemon.image;
  image.alt = '';

  nameSpan.classList.add('card-name');
  nameSpan.textContent = pokemon.name;

  button.append(numberSpan, image, nameSpan);
  li.appendChild(button);

  return li;
}


function renderList(pokemons) {
  listElement.innerHTML = '';

  if (pokemons.length === 0) {
    listStatus.textContent = 'Aucun Pokémon ne correspond à votre recherche.';
  } else {
    listStatus.textContent = '';
    pokemons.forEach((pokemon) => {
      const card = createCard(pokemon);
      listElement.appendChild(card);
    });
  }
}


function normalize(text) {
  return text.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toLowerCase();
}


function getVisiblePokemons() {
  const query = normalize(criteria.query);
  if (query === '') {
    if (criteria.sort === 'name') {
      const sortedPokemons = [...allPokemons].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      return sortedPokemons;
    } else {
      const sortedPokemons = [...allPokemons].sort((a, b) => a.id - b.id);
      return sortedPokemons;
    }
  } else if (query[0] === '#' && !isNaN(parseInt(query.slice(1)))) {
    const number = parseInt(query.slice(1));
    const filteredPokemons = allPokemons.filter((pokemon) => pokemon.id === number);
    return filteredPokemons;
  } else {
    if (criteria.sort === 'name') {
      const sortedPokemons = [...allPokemons].sort((a, b) => a.name.localeCompare(b.name, 'fr'));
      const filteredPokemons = sortedPokemons.filter((pokemon) =>
        normalize(pokemon.name).includes(query)
      );
      return filteredPokemons;
    } else {
      const filteredPokemons = allPokemons.filter((pokemon) =>
        normalize(pokemon.name).includes(query)
      );
      return filteredPokemons;
    }
  }

}

/** Fourni : affiche la liste selon les critères actuels. */
function refreshList() {
  renderList(getVisiblePokemons());
}

/**
 * ★★ setupList : branche les événements de la liste. main.js l'appelle une fois, au démarrage.
 *
 * Reçoit : rien.
 * Fait, en trois écouteurs :
 *   1. La recherche : chaque lettre tapée dans searchInput (événement input) met à jour criteria.query,
 *      puis appelle refreshList().
 *   2. Le tri : un clic sur sortButton bascule criteria.sort entre "number" et "name", le texte du bouton
 *      entre "#" et "A", et son aria-label entre "Trier par nom" et "Trier par numéro", puis appelle refreshList().
 *   3. Le clic sur une carte : ouvre sa fiche avec showDetail(id).
 * Règles :
 *   - un seul écouteur de clic pour les 151 cartes, posé sur listElement (délégation d'événements) ;
 *   - un clic entre deux cartes ne fait rien ;
 *   - l'aria-label annonce ce que fera le prochain clic (un lecteur d'écran le lit).
 * ★★★ Les flèches de la fiche (#detail-prev, #detail-next) s'écrivent ici aussi, une fois showDetail écrite :
 *   - elles affichent le Pokémon du numéro précédent ou suivant (le 006 et le 008 depuis le 007),
 *     quel que soit le tri ou la recherche ;
 *   - elles ont besoin de showDetail et de currentPokemon.
 */
function setupList() {
  // TODO ★★★ Les flèches de la fiche : voir la spécification au-dessus de cette fonction. Indices : page de l'étape 2, section « Les flèches ».
  searchInput.addEventListener('input', (event) => {
    criteria.query = event.target.value;
    refreshList();
  });
  sortButton.addEventListener('click', () => {
    if (criteria.sort === 'number') {
      criteria.sort = 'name';
      sortButton.textContent = '#';
      sortButton.ariaLabel = 'Trier par numéro';
    } else {
      criteria.sort = 'number';
      sortButton.textContent = 'A';
      sortButton.ariaLabel = 'Trier par nom';
    }
    refreshList();
  });
  listElement.addEventListener('click', (event) => {
    const card = event.target.closest('.card');
    if (card) {
      const id = parseInt(card.dataset.id);
      showDetail(id);
    }
  });

  const detailPrev = document.querySelector('#detail-prev');
  const detailNext = document.querySelector('#detail-next');

  detailPrev.addEventListener('click', () => {
    if (currentPokemon) {
      const prevId = currentPokemon.id - 1;
      if (prevId >= 1) {
        showDetail(prevId);
      }
    }
  });

  detailNext.addEventListener('click', () => {
    if (currentPokemon) {
      const nextId = currentPokemon.id + 1;
      if (nextId <= allPokemons.length) {
        showDetail(nextId);
      }
    }
  });
}


function createTypePill(type) {
  const pill = document.createElement('li');
  pill.className = 'type-pill';
  pill.dataset.type = type.key;
  pill.textContent = type.label;
  return pill;
}


function createStatRow(stat) {
  const label = document.createElement('span');
  label.className = 'stat-label';
  label.textContent = stat.label;

  const value = document.createElement('span');
  value.className = 'stat-value';
  value.textContent = String(stat.value).padStart(3, '0');

  const fill = document.createElement('span');
  fill.className = 'stat-fill';
  fill.style.width = `${Math.round((stat.value / 255) * 100)}%`;
  const bar = document.createElement('span');
  bar.className = 'stat-bar';
  bar.append(fill);

  const row = document.createElement('li');
  row.className = 'stat';
  row.append(label, value, bar);
  return row;
}


function showDetail(id) {
  // Fourni : retrouver le Pokémon cliqué, et le garder pour les flèches.
  const pokemon = allPokemons.find((item) => item.id === id);
  if (!pokemon) {
    return;
  }
  currentPokemon = pokemon;

  const detailName = document.querySelector('#detail-name');
  const detailNumber = document.querySelector('#detail-number');
  const detailImage = document.querySelector('#detail-image');
  const detailWeight = document.querySelector('#detail-weight');
  const detailHeight = document.querySelector('#detail-height');
  const detailDescription = document.querySelector('#detail-description');
  const detailAbilities = document.querySelector('#detail-abilities');
  const viewDetail = document.querySelector('#view-detail');
  const detailTypes = document.querySelector('#detail-types');
  const detailStats = document.querySelector('#detail-stats');
  const detailPrev = document.querySelector('#detail-prev');
  const detailNext = document.querySelector('#detail-next');

  detailName.textContent = pokemon.name;
  detailNumber.textContent = `#${pokemon.id.toString().padStart(3, '0')}`;
  detailImage.src = pokemon.image;
  detailImage.alt = pokemon.name;
  detailWeight.textContent = `${pokemon.weight} kg`;
  detailHeight.textContent = `${pokemon.height} m`;
  detailDescription.textContent = pokemon.description;
  detailAbilities.textContent = pokemon.abilities.join('\n');
  viewDetail.setAttribute('data-type', pokemon.types[0].key);

  detailTypes.innerHTML = '';
  detailStats.innerHTML = '';

  pokemon.types.forEach((type) => {
    const typePill = createTypePill(type);
    detailTypes.append(typePill);
  });

  pokemon.stats.forEach((stat) => {
    const statRow = createStatRow(stat);
    detailStats.append(statRow);
  });

  detailPrev.disabled = currentPokemon.id === 1;
  detailNext.disabled = currentPokemon.id === allPokemons.length;

  // Fourni : le bouton de l'équipe (étape 3), puis l'affichage de la fiche.
  updateTeamButton(pokemon);
  showView('detail');
}
