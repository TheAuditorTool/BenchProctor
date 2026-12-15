<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class HoldBadgesController
{
    #[Route(path: '/badges/hold', name: 'badges_hold', methods: ['POST'])]
    public function holdBadges(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $requested = '/var/app/data/' . (string)$data;
        if (!is_file($requested) || !is_readable($requested)) { return new JsonResponse(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return new JsonResponse(['content' => $content], 200);
    }
}
