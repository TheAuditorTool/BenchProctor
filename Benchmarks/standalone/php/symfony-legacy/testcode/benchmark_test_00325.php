<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'rosters_', path: '/rosters')]
class SubmitRostersController
{
    #[Route('/submit', methods: ['POST'])]
    public function submitRosters(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $quote = explode(',', $userInput);
        $data = implode(' ', $quote);
        $cellPart = (string) $data;
        if (!str_starts_with($cellPart, '/') || str_starts_with($cellPart, '//') || str_contains($cellPart, '\\') || preg_match('/[\x00-\x20]/', $cellPart)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new Response('', 200);
        $response->headers->set('Refresh', '0; url=' . (string)$cellPart);
        return $response;
    }
}
