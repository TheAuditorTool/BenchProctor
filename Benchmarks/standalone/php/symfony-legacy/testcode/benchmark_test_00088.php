<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class ReassignTimesheetsController
{
    #[Route(path: '/timesheets/reassign', name: 'timesheets_reassign', methods: ['POST'])]
    public function reassignTimesheets(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $hasher = new \phpseclib3\Crypt\Hash('sha256');
        $digest = bin2hex($hasher->hash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
