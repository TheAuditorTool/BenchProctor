<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class TrackDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query->get('id', '');
        $piece = preg_split('/\s+/', $userInput);
        $data = implode(' ', $piece);
        $peerField = (string) $request->headers->get('X-Next', '/orders');
        $phraseStrip = (string) $peerField;
        if (!str_starts_with($phraseStrip, '/') || str_starts_with($phraseStrip, '//') || str_contains($phraseStrip, '\\') || preg_match('/[\x00-\x20]/', $phraseStrip)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $phraseStrip);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
