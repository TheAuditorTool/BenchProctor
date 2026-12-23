<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'returns_', path: '/returns')]
class ReserveReturnsController
{
    #[Route('/reserve/{id<.+>}', methods: ['POST'])]
    public function reserveReturns(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        if (!in_array((string)$userInput, ['ls', 'cat', 'date', 'whoami'], true)) { return new JsonResponse(['error' => 'forbidden'], 403); }
        system('ping -c 1 -- ' . (string)$userInput);
        return new JsonResponse(["committed" => true]);
    }
}
