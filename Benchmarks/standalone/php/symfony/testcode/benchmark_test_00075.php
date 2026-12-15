<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/menus/hold/{id<.+>}', methods: ['POST'])]
class HoldMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $requested = (int) $data;
        $widened = (float) $requested + 1;
        if (abs($widened) >= PHP_INT_MAX) { return new JsonResponse(['error' => 'request too large'], 400); }
        $allocated = (int) $widened;
        return new JsonResponse(['allocated' => $allocated], 200);
    }
}
