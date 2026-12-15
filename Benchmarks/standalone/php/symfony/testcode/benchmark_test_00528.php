<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class RescheduleFacilitiesController
{
    public function rescheduleFacilities(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $target = (string) $data;
        if (!str_starts_with($target, '/') || str_starts_with($target, '//') || str_contains($target, '\\') || preg_match('/[\x00-\x20]/', $target)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $processed = $target;
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$processed);
        return $response;
    }
}
