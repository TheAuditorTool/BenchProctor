<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ScheduleToursController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $card = new class($userInput) { public function __construct(private string $raw) {} public function value(): string { return $this->raw; } };
        $data = $card->value();
        $elementLot = (int) $data;
        $section = $elementLot * 8;
        if (!is_int($section)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $memo = new \SplFixedArray($section);
        return new JsonResponse(['slots' => $memo->getSize()], 200);
    }
}
