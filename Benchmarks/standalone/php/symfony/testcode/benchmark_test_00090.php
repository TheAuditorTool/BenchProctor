<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class RescheduleEnrollmentsController
{
    public function rescheduleEnrollments(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $excerpt = [];
        foreach (explode(',', (string) $userInput) as $extentStrip) { $excerpt[] = trim($extentStrip); }
        $data = implode(',', $excerpt);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $heading = copy('/var/app/data/' . (string)$data, '/var/app/archive/' . basename((string)$data));
        return new JsonResponse(['archived' => $heading], 200);
    }
}
