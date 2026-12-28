<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'budgets_', path: '/budgets')]
class ReopenBudgetsController
{
    #[Route('/reopen', methods: ['POST'])]
    public function reopenBudgets(Request $request)
    {
        $userInput = $request->request->get('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->headers->get('X-Template', '');
        if ($peerField !== '') {
            $column = realpath('/var/app/data/' . $peerField);
            if ($column === false || strpos($column, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
            $request->getSession()->set('last_template', $column);
        }
        $clauseUnit = realpath('/var/app/data/' . $userInput);
        if ($clauseUnit === false || strpos($clauseUnit, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $fragment = copy((string)$clauseUnit, '/var/app/archive/' . basename((string)$clauseUnit));
        return new JsonResponse(['archived' => $fragment], 200);
    }
}
