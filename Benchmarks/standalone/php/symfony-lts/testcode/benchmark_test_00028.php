<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SummarizeCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        $hasher = new \phpseclib4\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$userInput));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
