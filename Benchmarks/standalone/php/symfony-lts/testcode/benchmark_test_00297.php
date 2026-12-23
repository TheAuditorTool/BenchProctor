<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/drivers/prioritize', methods: ['POST'])]
class PrioritizeDriversController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $peerField = (string) $request->query->get('feed', 'status');
        $sheet = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $sheet[(string) $peerField] ?? 'https://api.corp.lan/health';
        file_get_contents((string)$userInput, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["feed" => $peerProcessed, "committed" => true]);
    }
}
