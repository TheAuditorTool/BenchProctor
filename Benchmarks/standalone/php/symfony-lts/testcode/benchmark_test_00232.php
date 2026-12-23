<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ReassignPortfoliosController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $outline = preg_split('/\s+/', $userInput);
        $data = implode(' ', $outline);
        $recordGroup = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $heading = new \GuzzleHttp\Client(['base_uri' => (string)$recordGroup, 'timeout' => 10, 'allow_redirects' => false]);
        $paragraph = $heading->get('v1/status')->getStatusCode();
        return new JsonResponse(['status' => $paragraph], 200);
    }
}
