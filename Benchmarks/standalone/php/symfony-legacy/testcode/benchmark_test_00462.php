<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendWishlistsController
{
    public function suspendWishlists(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $rows = (int) $data;
        $slotCount = $rows * 8;
        if (!is_int($slotCount)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($slotCount);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
