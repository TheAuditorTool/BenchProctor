<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'returns_', path: '/returns')]
class SuspendReturnsController
{
    #[Route('/suspend', methods: ['POST'])]
    public function suspendReturns(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $chunk = ['value' => $userInput];
        $data = $chunk['value'] ?? '';
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
