<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SubmitTripsController
{
    #[Route(path: '/trips/submit', name: 'trips_submit', methods: ['POST'])]
    public function submitTrips(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        $field = preg_split('/\s+/', $userInput);
        $data = implode(' ', $field);
        $peerField = (string) $request->headers->get('X-Theme', 'light');
        setcookie('theme', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        $resp = new JsonResponse(['ok' => 1]);
        $resp->headers->set('Set-Cookie', 'session=' . rawurlencode((string)$data) . '; Path=/; HttpOnly; SameSite=Strict');
        return $resp;
    }
}
