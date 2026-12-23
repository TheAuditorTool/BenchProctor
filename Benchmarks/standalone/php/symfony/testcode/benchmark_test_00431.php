<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitTripsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        $excerpt = [];
        foreach (explode(',', (string) $userInput) as $sectionCard) { $excerpt[] = trim($sectionCard); }
        $data = implode(',', $excerpt);
        $peerField = (string) $request->headers->get('X-Theme', 'light');
        setcookie('__Secure-theme', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        $sessionCookie = \Symfony\Component\HttpFoundation\Cookie::fromString('session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict');
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie($sessionCookie);
        return $resp;
    }
}
