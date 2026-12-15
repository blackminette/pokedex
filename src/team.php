<?php
// Étape 6 : les règles de l'équipe, vérifiées par le serveur. Ce sont les règles de lundi, en PHP.
// Niveaux : ★ facile, ★★ moyen. Fais les TODO dans l'ordre de leurs numéros (les TODO 1 et 2 sont dans api/team.php).

const TEAM_MAX = 6;

function getTeam(): array
{
    return $_SESSION['team'] ?? [];
}

function findPokemonName(PDO $db, int $id): ?string
{
    $stat = $db->prepare('SELECT name FROM pokemon WHERE id = :id');
    $stat->execute(['id' => $id]);
    $name = $stat->fetchColumn();
    return $name === false ? null : $name;
}

function addToTeam(PDO $db, int $id): array
{
    $name = findPokemonName($db, $id);
    if ($name === null) {
        return ['ok' => false, 'message' => "Pokémon #$id introuvable."];
    }

    $team = getTeam();

    if (in_array($id, $team, true)) {
        return ['ok' => false, 'message' => "{$name} est déjà dans votre équipe."];
    }

    if (count($team) >= TEAM_MAX) {
        return ['ok' => false, 'message' => "Équipe complète (6/6) : retirez un Pokémon depuis Mon équipe."];
    }

    $team[] = $id;
    $_SESSION['team'] = $team;

    return ['ok' => true, 'message' => "{$name} rejoint votre équipe !"];
}

function removeFromTeam(int $id): void
{
    $team = getTeam();
    $team = array_values(array_filter($team, fn($pokemonId) => $pokemonId !== $id));
    $_SESSION['team'] = $team;
}
