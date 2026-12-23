<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'drivers_', path: '/drivers')]
class SplitDriversController
{
    #[Route('/split', methods: ['POST'])]
    public function splitDrivers(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->query->get('locale', 'en');
        setcookie('__Secure-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => '__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
