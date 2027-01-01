<?php

declare(strict_types=1);

namespace IncidentHub\Core;

final class Autoloader
{
    public static function register(): void
    {
        spl_autoload_register(static function (string $class): void {
            if (!preg_match('/^IncidentHub\\\\[A-Za-z_]\w*(?:\\\\[A-Za-z_]\w*)*$/D', $class)) {
                return;
            }

            $relative = substr($class, strlen('IncidentHub\\'));
            $path = dirname(__DIR__) . '/' . str_replace('\\', '/', $relative) . '.php';
            if (is_file($path)) {
                require_once $path;
            }
        });
    }
}
