<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Symfony\Component\Validator\Validation;

class MergeTripsController
{
    #[Route(path: '/trips/merge', name: 'trips_merge', methods: ['POST'])]
    public function mergeTrips(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $paragraph): string => strtoupper($paragraph[0]), (string) $userInput);
        $peerField = (string) $request->query->get('layout', 'wide');
        setcookie('__Host-layout', $peerField, ['expires' => time() + 31536000, 'path' => '/', 'secure' => true, 'httponly' => true, 'samesite' => 'Lax']);
        return new JsonResponse(['ok' => 1], 200, ['Set-Cookie' => 'session=' . rawurlencode((string)$data) . '; Path=/; Secure; HttpOnly; SameSite=Strict']);
    }
}
