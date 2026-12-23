<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'balances_', path: '/balances')]
class HoldBalancesController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdBalances(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $excerpt->payload;
        $elementBlock = (int) $data;
        $note = (float) $elementBlock + 1;
        if (abs($note) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'request too large'], 400); }
        $content = (int) $note;
        return new JsonResponse(['allocated' => $content], 200);
    }
}
