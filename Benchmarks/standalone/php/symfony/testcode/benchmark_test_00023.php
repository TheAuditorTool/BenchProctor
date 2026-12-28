<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'venues_', path: '/venues')]
class HoldVenuesController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdVenues(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Locale', 'en');
        setcookie('__Host-locale', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->setCookie(\Symfony\Component\HttpFoundation\Cookie::create('session', (string)$data, 0, '/', null, true, true, false, 'Strict'));
        return $resp;
    }
}
