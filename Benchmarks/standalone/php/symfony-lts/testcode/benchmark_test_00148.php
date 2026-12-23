<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'lessons_', path: '/lessons')]
class ShowLessonsController
{
    #[Route('/show/{id<.+>}', methods: ['POST'])]
    public function showLessons(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $segment = explode(',', (string) $userInput);
        $passageRow = [];
        while (count($segment)) { $passageRow[] = trim(array_shift($segment)); }
        $data = implode(',', $passageRow);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }
}
