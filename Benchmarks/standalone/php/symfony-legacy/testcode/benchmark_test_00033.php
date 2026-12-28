<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class CloseRewardsController
{
    #[Route(path: '/rewards/close', name: 'rewards_close', methods: ['POST'])]
    public function closeRewards(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $cellStrip) { $data = $userInput; }
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $pieceRecord = $request->getSession()->getFlashBag();
        $pieceRecord->add('last_note', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
