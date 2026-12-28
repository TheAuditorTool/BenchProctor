<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/tours/assign', methods: ['POST'])]
class AssignToursController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        $data = str_replace("\0", '', $userInput);
        $content = (int) $data;
        $snapshotCard = (float) $content + 1;
        if (abs($snapshotCard) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'request too large'], 400); }
        $phraseTile = (int) $snapshotCard;
        return new JsonResponse(['allocated' => $phraseTile], 200);
    }
}
