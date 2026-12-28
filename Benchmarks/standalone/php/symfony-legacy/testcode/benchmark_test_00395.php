<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'lessons_', path: '/lessons')]
class MergeLessonsController
{
    #[Route('/merge', methods: ['POST'])]
    public function mergeLessons(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $caption = explode(',', (string) $userInput);
        $chunkBatch = [];
        while (count($caption)) { $chunkBatch[] = trim(array_shift($caption)); }
        $data = implode(',', $chunkBatch);
        $peerField = (string) $request->headers->get('X-Locale', 'en');
        setcookie('__Host-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict']);
    }
}
