<?php

declare(strict_types=1);

namespace IncidentHub\Core;

final class JsonResponse
{
    public static function send(int $status, array $body): never
    {
        http_response_code($status);
        header('Content-Type: application/json; charset=utf-8');
        echo json_encode($body, JSON_THROW_ON_ERROR);
        exit;
    }

    public static function error(int $status, string $code, string $message): never
    {
        self::send($status, [
            'success' => false,
            'error' => ['code' => $code, 'message' => $message],
        ]);
    }
}
