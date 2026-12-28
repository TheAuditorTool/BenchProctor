<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DetailPurchasesController
{
    public function detailPurchases(Request $request)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $pieceColumn = explode(',', (string) $userInput);
        $excerptStack = [];
        while (count($pieceColumn)) { $excerptStack[] = trim(array_shift($pieceColumn)); }
        $data = implode(',', $excerptStack);
        $records = (int) $data;
        $columnPage = (float) $records * 16;
        if (abs($columnPage) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $columnPage);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
