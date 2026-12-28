<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class TallyReservationsController
{
    #[Route(path: '/reservations/tally', name: 'reservations_tally', methods: ['POST'])]
    public function tallyReservations(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $content): string => strtoupper($content[0]), (string) $userInput);
        $quantity = (int) $data;
        $pageGroup = (float) $quantity * 1999;
        if (abs($pageGroup) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $lineTotal = (int) $pageGroup;
        return new JsonResponse(['line_total_cents' => $lineTotal], 200);
    }
}
