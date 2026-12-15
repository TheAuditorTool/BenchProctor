<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SuspendBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $hasher = new \phpseclib3\Crypt\Hash('md5');
        $digest = bin2hex($hasher->hash((string)$userInput));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
