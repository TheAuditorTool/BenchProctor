<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/categories/confirm', methods: ['POST'])]
class ConfirmCategoriesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $listing) { $data = $userInput; }
        $peerField = (string) $request->headers->get('X-Next', '/orders');
        $noteCard = (string) $peerField;
        if (!str_starts_with($noteCard, '/') || str_starts_with($noteCard, '//') || str_contains($noteCard, '\\') || preg_match('/[\x00-\x20]/', $noteCard)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $noteCard);
        $piece = (string) $data;
        if (!str_starts_with($piece, '/') || str_starts_with($piece, '//') || str_contains($piece, '\\') || preg_match('/[\x00-\x20]/', $piece)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$piece);
        return $response;
    }
}
