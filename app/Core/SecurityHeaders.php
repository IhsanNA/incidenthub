<?php

declare(strict_types=1);

namespace IncidentHub\Core;

final class SecurityHeaders
{
    public static function send(): void
    {
        header_remove('X-Powered-By');
        header("Content-Security-Policy: default-src 'none'; script-src 'self'; style-src 'self'; "
            . "font-src 'self'; img-src 'self' data:; connect-src 'self'; base-uri 'none'; "
            . "form-action 'self'; frame-ancestors 'none'");
        header('X-Content-Type-Options: nosniff');
        header('X-Frame-Options: DENY');
        header('Referrer-Policy: no-referrer');
        header('Cache-Control: no-store');
    }
}
