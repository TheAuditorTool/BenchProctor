<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/lots/confirm', methods: ['POST'])]
class ConfirmLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $cardRecord = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($cardRecord) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $rows = (int) $data;
        $entryTile = (float) $rows * 8;
        if (abs($entryTile) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $entryTile);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
