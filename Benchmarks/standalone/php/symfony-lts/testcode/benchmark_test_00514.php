<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'grants_', path: '/grants')]
class UpdateGrantsController
{
    #[Route('/update', methods: ['POST'])]
    public function updateGrants(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $fragment = preg_split('/\s+/', $userInput);
        $data = implode(' ', $fragment);
        $outlineCard = (string) $data;
        if (!str_starts_with($outlineCard, '/') || str_starts_with($outlineCard, '//') || str_contains($outlineCard, '\\') || preg_match('/[\x00-\x20]/', $outlineCard)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new Response('', 302, ['Location' => (string)$outlineCard]);
    }
}
