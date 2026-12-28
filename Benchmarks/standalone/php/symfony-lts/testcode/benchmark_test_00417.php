<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/facilities/prioritize', methods: ['POST'])]
class PrioritizeFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $block = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $block->payload;
        $digest = hash('md5', (string)$data);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
