<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/balances/publish', methods: ['POST'])]
class PublishBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = (!empty($userInput)) ? $userInput : '';
        $digest = hash('sha3-256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
