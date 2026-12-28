<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ListEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $digest = hash('sha3-256', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
