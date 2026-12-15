<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PublishKitsController
{
    public function publishKits(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $_coerced = (float)$data;
        $processed = $_coerced;
        putenv('TENANT_DISPLAY_NAME=' . (string) $processed);
        return new JsonResponse(["committed" => true]);
    }
}
