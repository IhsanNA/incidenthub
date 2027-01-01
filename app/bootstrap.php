<?php

declare(strict_types=1);

use IncidentHub\Core\Autoloader;
use IncidentHub\Core\Config;
use IncidentHub\Core\SecurityHeaders;

ini_set('display_errors', '0');
date_default_timezone_set('UTC');
require_once __DIR__ . '/Core/Autoloader.php';
Autoloader::register();

if (PHP_SAPI !== 'cli') {
    SecurityHeaders::send();
}

return Config::load();
