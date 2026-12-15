<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/timesheets/update', methods: ['POST'])]
class UpdateTimesheetsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $hasher = new \phpseclib4\Crypt\Hash('sha256');
        $digest = bin2hex($hasher->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
