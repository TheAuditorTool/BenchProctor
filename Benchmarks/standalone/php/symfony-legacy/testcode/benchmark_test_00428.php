<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'periods_', path: '/periods')]
class LockPeriodsController
{
    #[Route('/lock', methods: ['POST'])]
    public function lockPeriods(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $target = (string) $data;
        if (!str_starts_with($target, '/') || str_starts_with($target, '//') || str_contains($target, '\\') || preg_match('/[\x00-\x20]/', $target)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $processed = $target;
        return new Response('', 302, ['Location' => (string)$processed]);
    }
}
