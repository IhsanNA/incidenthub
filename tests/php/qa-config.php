<?php

declare(strict_types=1);

use IncidentHub\Core\Config;

if (PHP_SAPI !== 'cli') {
    exit(1);
}

// Copy only the configuration reader and safe defaults into a disposable fixture.
$root = dirname(__DIR__, 2);
$fixture = sys_get_temp_dir() . '/ih-qa-' . bin2hex(random_bytes(8));
mkdir($fixture, 0700);
mkdir($fixture . '/app/Core', 0700, true);
mkdir($fixture . '/config', 0700);

try {
    foreach (['/app/Core/Config.php', '/config/app.php'] as $file) {
        copy($root . $file, $fixture . $file);
    }
    require $fixture . '/app/Core/Config.php';
    require $root . '/app/Core/Autoloader.php';
    IncidentHub\Core\Autoloader::register();
    foreach (['IncidentHub\\Missing', 'IncidentHub\\Core\\Bad-Name', 'Other\\Config'] as $name) {
        if (class_exists($name)) {
            throw new RuntimeException('Unexpected class loaded');
        }
    }
    echo "OK missing and invalid names\n";

    $override = $fixture . '/config/local.php';
    foreach ([null, [], ['environment' => 'testing'], ['environment' => 'development']] as $settings) {
        if ($settings !== null) {
            file_put_contents($override, '<?php return ' . var_export($settings, true) . ';');
        }
        if (Config::load()->environment !== ($settings['environment'] ?? 'production')) {
            throw new RuntimeException('Incorrect merged environment');
        }
    }
    echo "OK default, empty, testing and development overrides\n";

    foreach ([['environment' => 'unexpected'], ['environment' => []], false] as $settings) {
        file_put_contents($override, '<?php return ' . var_export($settings, true) . ';');
        try {
            Config::load();
            throw new RuntimeException('Invalid override accepted');
        } catch (InvalidArgumentException | TypeError) {
            // Invalid inputs must not silently change the environment.
        }
    }
    echo "OK invalid overrides rejected\n";
} finally {
    foreach (['/config/local.php', '/config/app.php', '/app/Core/Config.php'] as $file) {
        if (is_file($fixture . $file)) {
            unlink($fixture . $file);
        }
    }
    foreach (['/config', '/app/Core', '/app', ''] as $dir) {
        rmdir($fixture . $dir);
    }
}
