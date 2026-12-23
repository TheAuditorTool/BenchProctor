<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ConfirmTransfersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $segment = ['value' => $userInput];
        $data = $segment['value'] ?? '';
        $rows = (int) $data;
        $blockPage = (float) $rows * 8;
        if (abs($blockPage) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $blockPage);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
