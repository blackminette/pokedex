<?php

require __DIR__ . '/src/db.php';

$db = getDb();

$stat = $db->prepare("DELETE FROM team WHERE id = :id");

if ($_SERVER['REQUEST_METHOD'] === 'POST') {
    $stat->execute(['id' => $_POST['id']]);
}

header('Location: my-teams.php' . ($_SERVER['REQUEST_METHOD'] === 'POST' ? '?deleted=1' : ''));
exit;
