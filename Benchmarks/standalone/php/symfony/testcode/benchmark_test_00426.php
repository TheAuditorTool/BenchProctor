<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'drivers_', path: '/drivers')]
class DetailDriversController
{
    #[Route('/detail/{id<.+>}', methods: ['POST'])]
    public function detailDrivers(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = substr((string) $userInput, 0, 1048576);
        $phraseGroup = (string) $data;
        if (!str_starts_with($phraseGroup, '/') || str_starts_with($phraseGroup, '//') || str_contains($phraseGroup, '\\') || preg_match('/[\x00-\x20]/', $phraseGroup)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new Response('', 302, ['Location' => (string)$phraseGroup]);
    }
}
