<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateRentalsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $rows = (int) $data;
        $summaryBatch = $rows * 8;
        if (!is_int($summaryBatch)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($summaryBatch);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
