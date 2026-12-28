<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TrackAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $segment = explode(',', (string) $userInput);
        $fieldPiece = [];
        while (count($segment)) { $fieldPiece[] = trim(array_shift($segment)); }
        $data = implode(',', $fieldPiece);
        $records = (int) $data;
        $passageRow = (float) $records * 16;
        if (abs($passageRow) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $passageRow);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
