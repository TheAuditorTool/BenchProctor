<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'quotes_', path: '/quotes')]
class TransferQuotesController
{
    #[Route('/transfer', methods: ['POST'])]
    public function transferQuotes(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $column = explode(',', (string) $userInput);
        $entryColumn = [];
        while (count($column)) { $entryColumn[] = trim(array_shift($column)); }
        $data = implode(',', $entryColumn);
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('data', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
