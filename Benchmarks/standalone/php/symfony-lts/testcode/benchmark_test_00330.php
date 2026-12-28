<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PlanInspectionsController
{
    public function planInspections(Request $request)
    {
        $userInput = $request->getContent();
        preg_match('/\A(.*)\z/s', (string) $userInput, $snapshot);
        $data = $snapshot[1];
        $records = (int) $data;
        $remarkPanel = $records * 16;
        if (!is_int($remarkPanel)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $remarkPanel);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
