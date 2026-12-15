<?php
// Étape 5 : transforme les lignes de la base en Pokémon propres, ceux qu'attend le JavaScript.
// Niveaux : ★ facile, ★★ moyen, ★★★ difficile. Fais les TODO dans l'ordre de leurs numéros (le TODO 1 est dans src/db.php, le TODO 5 dans api/pokemon.php).
// toPokemon() et ses petites fonctions sont fournies : c'est le toPokemon() de lundi, écrit en PHP.

const STAT_LABELS = [
    'hp' => 'PV',
    'attack' => 'ATQ',
    'defense' => 'DÉF',
    'special_attack' => 'ATQ SPÉ',
    'special_defense' => 'DÉF SPÉ',
    'speed' => 'VIT',
];

function formatNumber(int $id): string
{
    return str_pad((string) $id, 3, '0', STR_PAD_LEFT);
}

function formatMeasure(float $value, string $unit): string
{
    return number_format($value, 1, ',', ' ') . ' ' . $unit;
}

function toPokemon(array $row, array $types, array $abilities): array
{
    $stats = [];
    foreach (STAT_LABELS as $column => $label) {
        $stats[] = [
            'key' => str_replace('_', '-', $column),
            'label' => $label,
            'value' => (int) $row[$column],
        ];
    }

    return [
        'id' => (int) $row['id'],
        'number' => formatNumber((int) $row['id']),
        'name' => $row['name'],
        'types' => $types,
        'height' => formatMeasure((float) $row['height_m'], 'm'),
        'weight' => formatMeasure((float) $row['weight_kg'], 'kg'),
        'abilities' => $abilities,
        'description' => $row['description'],
        'image' => $row['image'],
        'stats' => $stats,
    ];
}

/**
 * Fourni : les capacités de tous les Pokémon, en une seule requête, rangées par Pokémon.
 * C'est le modèle de findTypesById(), juste en dessous.
 *   [1 => ['Engrais', 'Chlorophylle'], 2 => ['Engrais', 'Chlorophylle'], ...]
 */
function findAbilitiesById(PDO $db): array
{
    $abilitiesById = [];
    $sql = 'SELECT pa.pokemon_id, a.label
            FROM pokemon_ability pa
            JOIN ability a ON a.ability_key = pa.ability_key
            ORDER BY pa.pokemon_id, pa.slot';
    foreach ($db->query($sql) as $row) {
        $abilitiesById[$row['pokemon_id']][] = $row['label'];
    }
    return $abilitiesById;
}


function findAllPokemons(PDO $db): array
{
    $typesById = findTypesById($db);
    $abilitiesById = findAbilitiesById($db);

    $pokemons = [];
    $sql = 'SELECT * FROM pokemon ORDER BY id';
    foreach ($db->query($sql) as $row) {
        $id = (int) $row['id'];
        $pokemons[] = toPokemon(
            $row,
            $typesById[$id] ?? [],
            $abilitiesById[$id] ?? [],
        );
    }
    return $pokemons;
}

/**
 * ★★ findTypesById : les types de tous les Pokémon, en une seule requête, rangés par Pokémon.
 *
 * Reçoit : la connexion PDO.
 * Renvoie : pour chaque id de Pokémon, la liste de ses types, chacun avec sa clé anglaise et son nom français.
 *   [1 => [['key' => 'grass', 'label' => 'Plante'], ['key' => 'poison', 'label' => 'Poison']], 4 => [...], ...]
 * Règles :
 *   - même modèle que findAbilitiesById(), juste au-dessus, avec les tables pokemon_type et type ;
 *   - les types d'un Pokémon gardent leur ordre (la colonne slot) : le premier colore la fiche.
 */
function findTypesById(PDO $db): array
{
    $typesById = [];
    // TODO 3 ★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 5, section « TODO 3 ».
    return $typesById;
}

/**
 * ★★★ findPokemon : un seul Pokémon, au format propre, ou null si cet id n'existe pas.
 *
 * Reçoit : la connexion PDO et l'id d'un Pokémon.
 *   25
 * Renvoie : le Pokémon propre (le même format que dans findAllPokemons), ou null.
 * Règles :
 *   - l'id vient de l'adresse (api/pokemon.php?id=25), donc de l'utilisateur : une requête préparée,
 *     l'id ne va jamais dans le texte du SQL ;
 *   - pour ses types et ses capacités, le plus simple suffit : findTypesById($db)[$id] ?? [].
 */
function findPokemon(PDO $db, int $id): ?array
{
    // TODO 4 ★★★ À toi de jouer. Pourquoi, découpage et indices : page de l'étape 5, section « TODO 4 ».
    return null;
}
