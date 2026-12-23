<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/lots/show', methods: ['POST'])]
class ShowLotsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $draft): string => strtoupper($draft[0]), (string) $userInput);
        [, $phraseUnit] = array_pad(explode('.', (string)$data), 2, '');
        $claims = json_decode(\Firebase\JWT\JWT::urlsafeB64Decode($phraseUnit), true) ?: [];
        return new JsonResponse(['role' => $claims['role'] ?? 'guest'], 200);
    }
}
