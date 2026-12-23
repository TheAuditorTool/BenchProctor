<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/kits/reschedule', methods: ['POST'])]
class RescheduleKitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $part);
        $data = $part[1];
        $rows = (int) $data;
        $summaryLine = $rows * 8;
        if (!is_int($summaryLine)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray($summaryLine);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
