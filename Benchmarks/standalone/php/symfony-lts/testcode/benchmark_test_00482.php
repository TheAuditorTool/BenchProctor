<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'accounts_', path: '/accounts')]
class ScheduleAccountsController
{
    #[Route('/schedule', methods: ['POST'])]
    public function scheduleAccounts(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $blank = " \t";
        $data = implode("\n", array_map(function (string $line) use ($blank): string { return rtrim($line, $blank); }, explode("\n", (string) $userInput)));
        $rows = (int) $data;
        $slotCount = (float) $rows * 8;
        if (abs($slotCount) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $slots = new \SplFixedArray((int) $slotCount);
        return new JsonResponse(['slots' => $slots->getSize()], 200);
    }
}
