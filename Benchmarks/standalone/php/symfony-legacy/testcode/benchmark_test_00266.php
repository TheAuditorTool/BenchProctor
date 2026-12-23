<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class UpdateCollectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $section = ['value' => $userInput];
        $data = $section['value'] ?? '';
        $records = (int) $data;
        $headingTile = (float) $records * 16;
        if (abs($headingTile) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", (int) $headingTile);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
