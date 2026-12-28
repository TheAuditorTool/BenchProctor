<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CloseLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $sample): string => strtoupper($sample[0]), (string) $userInput);
        $peerField = (string) $request->headers->get('X-Locale', 'en');
        setcookie('locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => '__Host-session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
