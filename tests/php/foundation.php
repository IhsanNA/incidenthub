<?php

declare(strict_types=1);

use IncidentHub\Core\Config;
use IncidentHub\Core\JsonResponse;

if (PHP_SAPI !== 'cli') {
    exit(1);
}

$root = dirname(__DIR__, 2);
$config = require $root . '/app/bootstrap.php';

function check(bool $valid, string $name): void
{
    if (!$valid) {
        throw new RuntimeException($name);
    }
    echo "OK $name\n";
}

check(PHP_VERSION_ID >= 80400, 'PHP baseline');
check($config instanceof Config && class_exists(JsonResponse::class), 'bootstrap and namespace');
check(!class_exists('OtherVendor\\Config'), 'foreign namespace ignored');
check(date_default_timezone_get() === 'UTC', 'UTC');
check((require $root . '/config/app.php') === ['environment' => 'production'], 'safe defaults');
check((require $root . '/config/local.example.php') === ['environment' => 'development'], 'example keys');
check((new Config('testing'))->environment === 'testing', 'testing environment');
try {
    new Config('invalid');
    throw new RuntimeException('Unexpected environment accepted');
} catch (InvalidArgumentException) {
    echo "OK unknown environment rejected\n";
}
