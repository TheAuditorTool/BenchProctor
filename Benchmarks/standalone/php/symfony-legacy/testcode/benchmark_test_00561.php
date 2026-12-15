<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/lots/activate/{id<.+>}', methods: ['POST'])]
class ActivateLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = urldecode($userInput);
        $rows = (int) $data;
        $slotCount = (float) $rows * 8;
        if (abs($slotCount) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $slotCount);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
