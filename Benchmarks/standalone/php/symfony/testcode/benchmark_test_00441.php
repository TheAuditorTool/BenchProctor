<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

class UnlockDispatchesController
{
    #[Route(path: '/dispatches/unlock', name: 'dispatches_unlock', methods: ['POST'])]
    public function unlockDispatches(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['variables']['input'] ?? '';
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $target = (string) $data;
        if (!str_starts_with($target, '/') || str_starts_with($target, '//') || str_contains($target, '\\') || preg_match('/[\x00-\x20]/', $target)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $processed = $target;
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$processed, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($page, 200, ['Content-Type' => 'text/html']);
    }
}
