<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class AssignBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $options = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $options['value'];
        $rows = (int) $data;
        $slotCount = (float) $rows * 8;
        if (abs($slotCount) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $slotCount);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
