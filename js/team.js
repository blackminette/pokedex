// Étape 3 : mon équipe (6 au maximum, sans doublon, avec des messages clairs).
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile. Les fonctions à écrire sont rangées dans cet ordre.
// Chaque fonction a sa spécification juste au-dessus d'elle : ce qu'elle reçoit, ce qu'elle renvoie
// ou ce qu'elle fait, et ses règles. La page de l'étape 3 dit pourquoi elle existe, comment la découper
// et comment vérifier qu'elle marche.
// Comme à l'étape 2, tu peux utiliser les variables globales des autres fichiers : allPokemons (les 151)
// et currentPokemon (le Pokémon de la fiche ouverte, rangé par showDetail).

/** Le nombre maximum de Pokémon dans l'équipe. */
const TEAM_MAX = 6;

/**
 * L'équipe : les id de ses membres, dans l'ordre où ils ont été ajoutés. Par exemple [7, 25, 133].
 * C'est la seule vérité sur l'équipe : le compteur, les cartes, le bouton de la fiche et l'écran
 * « Mon équipe » s'en déduisent tous, avec renderTeam().
 */
let team = [];


function isInTeam(id) {
  if (team.includes(id)) {
    return true;
  } else {
    return false;
  }
}


function removeFromTeam(id) {
  const index = team.indexOf(id);
  if (index !== -1) {
    team.splice(index, 1);
  }
}


function addToTeam(id) {
  if (isInTeam(id)) {
    const pokemon = allPokemons.find(p => p.id === id);
    return { ok: false, message: `${pokemon.name} est déjà dans votre équipe.` };
  }
  if (team.length >= TEAM_MAX) {
    const pokemon = allPokemons.find(p => p.id === id);
    return { ok: false, message: "Équipe complète (6/6) : retirez un Pokémon depuis Mon équipe." };
  }
  team.push(id);
  const pokemon = allPokemons.find(p => p.id === id);
  return { ok: true, message: `${pokemon.name} rejoint votre équipe !` };
}


function showDetailMessage(text) {
  const message = document.querySelector('#detail-message');
  message.textContent = text;
  message.hidden = text === '';
}


function updateTeamButton(pokemon) {
  const button = document.querySelector('#team-toggle');

  if (isInTeam(pokemon.id)) {
    button.textContent = "Dans l'équipe · Retirer";
    button.classList.add('button-outline');
    button.disabled = false;
  } else if (team.length >= TEAM_MAX) {
    button.textContent = "Ajouter à l'équipe";
    button.classList.remove('button-outline');
    button.disabled = true;
    showDetailMessage("Équipe complète (6/6) : retirez un Pokémon depuis Mon équipe.");
  } else {
    button.textContent = "Ajouter à l'équipe";
    button.classList.remove('button-outline');
    button.disabled = false;
    showDetailMessage('');
  }
}


function renderTeam() {

  const teamCount = document.querySelector('#team-count');
  const teamCountBadge = document.querySelector('#team-count-badge');
  const teamFormButton = document.querySelector('#team-form button');
  const teamSlots = document.querySelector('#team-slots');

  teamCount.textContent = team.length;
  teamCountBadge.textContent = team.length;

  teamFormButton.disabled = team.length === 0;

  const cards = document.querySelectorAll('a.card');
  cards.forEach(card => {
    const cardId = parseInt(card.dataset.id, 10);
    if (isInTeam(cardId)) {
      card.classList.add('card-in-team');
    } else {
      card.classList.remove('card-in-team');
    }
  })

  teamSlots.innerHTML = '';
  team.forEach(id => {
    const pokemon = allPokemons.find(p => p.id === id);
    const slot = createSlot(pokemon);
    teamSlots.appendChild(slot);
  });

  const emptySlotsCount = TEAM_MAX - team.length;
  for (let i = 0; i < emptySlotsCount; i++) {
    const emptySlot = createEmptySlot();
    teamSlots.appendChild(emptySlot);
  }

  renderSummary(team.map(id => allPokemons.find(p => p.id === id)));
}

/**
 * ★★ setupTeam : branche les événements de l'équipe. main.js l'appelle une fois, au démarrage.
 *
 * Reçoit : rien.
 * Fait : un clic sur le bouton de la fiche (#team-toggle) ajoute ou retire currentPokemon.
 *   - s'il est dans l'équipe : removeFromTeam, puis renderTeam() et updateTeamButton(currentPokemon) ;
 *   - sinon : addToTeam, puis renderTeam(), updateTeamButton(currentPokemon), et enfin le message renvoyé
 *     par addToTeam avec showDetailMessage (après updateTeamButton, qui vide le message).
 * ★★★ Un clic sur un bouton × de « Mon équipe » (.slot-remove) retire ce Pokémon (son data-id),
 *   puis appelle renderTeam(). Un seul écouteur, sur #team-slots (délégation, comme pour les cartes).
 * Règles :
 *   - un retrait n'affiche pas de message ;
 *   - le bloc de fin (le formulaire et le premier renderTeam) est fourni : laisse-le.
 */
function setupTeam() {
  // TODO ★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 3, section « setupTeam ».
  // TODO ★★★ Les boutons × de « Mon équipe » : voir la spécification au-dessus de cette fonction. Indices : page de l'étape 3, section « Les emplacements ».

  document.querySelector('#team-slots').addEventListener('click', (event) => {
    if (event.target.classList.contains('slot-remove')) {
      const id = parseInt(event.target.dataset.id, 10);
      removeFromTeam(id);
      renderTeam();
    }
  });

  document.querySelector('#team-toggle').addEventListener('click', () => {
    if (isInTeam(currentPokemon.id)) {
      removeFromTeam(currentPokemon.id);
      renderTeam();
      updateTeamButton(currentPokemon);
    } else {
      addToTeam(currentPokemon.id);
      renderTeam();
      updateTeamButton(currentPokemon);
      const message = addToTeam(currentPokemon.id).message;
      showDetailMessage(message);
    }

  });

  // Fourni : mardi, PHP traitera ce formulaire. Pour l'instant, on bloque l'envoi.
  document.querySelector('#team-form').addEventListener('submit', (event) => {
    event.preventDefault();
  });

  renderTeam();
}

/**
 * Fourni : l'emplacement d'un membre de l'équipe, pour l'écran « Mon équipe ».
 *   Carapuce donne
 *   <li class="slot">
 *     <img class="slot-image" src="https://…/7.png" alt="" width="40" height="40">
 *     <span class="slot-text">
 *       <span class="slot-number">#007</span>
 *       <span class="slot-name">Carapuce</span>
 *       <span class="slot-type type-pill" data-type="water">Eau</span>
 *     </span>
 *     <button type="button" class="slot-remove" data-id="7" aria-label="Retirer Carapuce de l'équipe">×</button>
 *   </li>
 * Le data-id du bouton × dit quel Pokémon retirer.
 * @param {Pokemon} pokemon
 * @returns {HTMLLIElement}
 */
function createSlot(pokemon) {
  const image = document.createElement('img');
  image.className = 'slot-image';
  image.src = pokemon.image;
  image.alt = '';
  image.width = 40;
  image.height = 40;

  const number = document.createElement('span');
  number.className = 'slot-number';
  number.textContent = `#${pokemon.number}`;

  const name = document.createElement('span');
  name.className = 'slot-name';
  name.textContent = pokemon.name;

  const type = document.createElement('span');
  type.className = 'slot-type type-pill';
  type.textContent = pokemon.types[0].label;
  type.dataset.type = pokemon.types[0].key;

  const text = document.createElement('span');
  text.className = 'slot-text';
  text.append(number, name, type);

  const remove = document.createElement('button');
  remove.type = 'button';
  remove.className = 'slot-remove';
  remove.textContent = '×';
  remove.dataset.id = pokemon.id;
  remove.setAttribute('aria-label', `Retirer ${pokemon.name} de l'équipe`);

  const slot = document.createElement('li');
  slot.className = 'slot';
  slot.append(image, text, remove);
  return slot;
}

/** Fourni : un emplacement libre, pour l'écran « Mon équipe ». */
function createEmptySlot() {
  const slot = document.createElement('li');
  slot.className = 'slot slot-empty';
  slot.textContent = 'Emplacement libre';
  return slot;
}

/**
 * Bonus ★★★ renderSummary : le résumé de l'équipe, dans #team-summary.
 *
 * Reçoit : les Pokémon de l'équipe (les objets, pas les id).
 * Fait :
 *   - équipe vide : remet le paragraphe d'attente du départ ;
 *   - sinon : les types couverts par l'équipe, sans doublon, en pastilles, puis la moyenne du total des
 *     statistiques des membres. Le HTML attendu, pour profiter du CSS fourni :
 *       <ul class="summary-types"><li class="type-pill" data-type="water">Eau</li>…</ul>
 *       <p class="summary-empty">Moyenne du total des statistiques : <strong>314</strong></p>
 *
 * @param {Pokemon[]} members
 */
function renderSummary(members) {
  // TODO Bonus ★★★ Indices : page de l'étape 3, section « renderSummary ».
}
