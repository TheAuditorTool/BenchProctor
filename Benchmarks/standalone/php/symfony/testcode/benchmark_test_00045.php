<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'expenses_', path: '/expenses')]
class SummarizeExpensesController
{
    #[Route('/summarize/{id<.+>}', methods: ['POST'])]
    public function summarizeExpenses(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = "{$userInput}";
        $field = hash_init('md4');
        hash_update($field, (string)$data);
        $digest = hash_final($field);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
