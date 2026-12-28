<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class DetailExpensesController
{
    public function detailExpenses(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $subject = new \phpseclib4\Crypt\Hash('sha3-256');
        $digest = bin2hex($subject->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
