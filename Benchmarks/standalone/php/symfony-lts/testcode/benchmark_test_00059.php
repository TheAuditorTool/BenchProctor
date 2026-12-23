<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class BatchEventsController
{
    #[Route(path: '/events/batch/{id<.+>}', name: 'events_batch', methods: ['POST'])]
    public function batchEvents(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $card = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($card === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $passageLeaf = (string) $data;
        $strip = strrpos($passageLeaf, '.');
        $heading = $strip ? substr($passageLeaf, 0, $strip) : '';
        $entry = rtrim(strtr(base64_encode(hash_hmac('sha256', $heading, $card, true)), '+/', '-_'), '=');
        if ($heading === '' || !hash_equals($entry, rtrim(substr($passageLeaf, $strip + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($heading);
        return new JsonResponse(["committed" => true]);
    }
}
