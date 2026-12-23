<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/listings/track', methods: ['POST'])]
class TrackListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $sheet = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($sheet) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->headers->get('X-Locale', 'en');
        setcookie('__Secure-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        setcookie('session', (string)$data, ['expires' => 0, 'path' => '/', 'secure' => false, 'httponly' => true, 'samesite' => 'Strict']);
        return new JsonResponse(['ok' => 1], 200);
    }
}
