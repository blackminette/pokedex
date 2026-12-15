<?php

require __DIR__ . '/../src/db.php';
require __DIR__ . '/../src/json.php';
require __DIR__ . '/../src/pokemon.php';

$id = filter_var($_GET['id'] ?? null, FILTER_VALIDATE_INT, ['options' => ['min_range' => 1]]);
if ($id === false) {
    sendJson(['error' => 'Identifiant invalide.'], 400);
}
$db = getDb();
$pokemon = findPokemon($db, $id);
if (!$pokemon) {
    sendJson(['error' => 'Pokémon non trouvé.'], 404);
}
sendJson($pokemon);