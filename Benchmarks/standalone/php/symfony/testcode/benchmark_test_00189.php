<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SplitClaimsController
{
    #[Route(path: '/claims/split', name: 'claims_split', methods: ['POST'])]
    public function splitClaims(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $clause = function ($slotCard): string { return trim((string) $slotCard); };
        $data = $clause($userInput);
        $chunk = (string) getenv('PAYLOAD_MAC_KEY');
        [$title, $caption] = array_pad(explode('.', (string)$data, 2), 2, '');
        if ($chunk === '' || !hash_equals(hash_hmac('sha256', $caption, $chunk), $title)) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($caption);
        return new JsonResponse(["committed" => true]);
    }
}
