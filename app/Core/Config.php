<?php

declare(strict_types=1);

namespace IncidentHub\Core;

use InvalidArgumentException;

final readonly class Config
{
    public function __construct(public string $environment)
    {
        if (!in_array($environment, ['development', 'testing', 'production'], true)) {
            throw new InvalidArgumentException('Invalid environment.');
        }
    }

    public static function load(): self
    {
        $directory = dirname(__DIR__, 2) . '/config';
        $defaults = require $directory . '/app.php';
        $local = $directory . '/local.php';
        $overrides = is_file($local) ? require $local : [];

        return new self(array_replace($defaults, $overrides)['environment']);
    }
}
