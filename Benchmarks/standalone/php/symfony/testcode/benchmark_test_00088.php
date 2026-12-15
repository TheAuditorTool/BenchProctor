<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'credits_', path: '/credits')]
class CreateCreditsController
{
    #[Route('/create', methods: ['POST'])]
    public function createCredits(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $parts = [];
        foreach (explode(',', (string) $userInput) as $token) { $parts[] = trim($token); }
        $data = implode(',', $parts);
        $target = (string) $data;
        if (!str_starts_with($target, '/') || str_starts_with($target, '//') || str_contains($target, '\\') || preg_match('/[\x00-\x20]/', $target)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $processed = $target;
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$processed);
        return $response;
    }
}
