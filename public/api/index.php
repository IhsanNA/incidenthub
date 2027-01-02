<?php

declare(strict_types=1);

use IncidentHub\Core\JsonResponse;

try {
    require dirname(__DIR__, 2) . '/app/bootstrap.php';

    $method = $_SERVER['REQUEST_METHOD'];
    if (!in_array($method, ['GET', 'POST'], true)) {
        header('Allow: GET');
        JsonResponse::error(405, 'METHOD_NOT_ALLOWED', 'Method not allowed.');
    }

    $resource = $_GET['resource'] ?? null;
    $action = $_GET['action'] ?? null;
    if (!is_string($resource) || !is_string($action) || $resource === '' || $action === '') {
        JsonResponse::error(400, 'INVALID_ROUTE', 'Resource and action are required.');
    }
    if ($resource !== 'system' || $action !== 'health') {
        JsonResponse::error(404, 'NOT_FOUND', 'Route not found.');
    }
    if ($method !== 'GET') {
        header('Allow: GET');
        JsonResponse::error(405, 'METHOD_NOT_ALLOWED', 'Method not allowed.');
    }

    JsonResponse::send(200, [
        'success' => true,
        'message' => 'Application foundation is available.',
        'data' => ['status' => 'ok'],
    ]);
} catch (Throwable) {
    http_response_code(500);
    header('Content-Type: application/json; charset=utf-8');
    echo '{"success":false,"error":{"code":"INTERNAL_ERROR","message":"Application unavailable."}}';
}
