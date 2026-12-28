<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'bookings_', path: '/bookings')]
class ExtendBookingsController
{
    #[Route('/extend', methods: ['POST'])]
    public function extendBookings(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $notice) { $data = $userInput; }
        if (!preg_match('#^[a-zA-Z0-9 _.%\\-]+#', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return new JsonResponse(["committed" => true]);
    }
}
