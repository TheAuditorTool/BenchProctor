<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/returns/submit', methods: ['POST'])]
class SubmitReturnsController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        ['value' => $data] = ['value' => $userInput];
        $sentence = hash_init('sha3-256');
        hash_update($sentence, (string)$data);
        $digest = hash_final($sentence);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
