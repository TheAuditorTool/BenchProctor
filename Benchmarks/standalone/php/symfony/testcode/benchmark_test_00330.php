<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/dispatches/prioritize', methods: ['POST'])]
class PrioritizeDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($chunk) => $chunk !== null))[0];
        $peerField = (string) $request->headers->get('X-Next', '/orders');
        $clausePanel = (string) $peerField;
        if (!str_starts_with($clausePanel, '/') || str_starts_with($clausePanel, '//') || str_contains($clausePanel, '\\') || preg_match('/[\x00-\x20]/', $clausePanel)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $clausePanel);
        $outlinePiece = (string) $data;
        if (!str_starts_with($outlinePiece, '/') || str_starts_with($outlinePiece, '//') || str_contains($outlinePiece, '\\') || preg_match('/[\x00-\x20]/', $outlinePiece)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$outlinePiece);
        return $response;
    }
}
