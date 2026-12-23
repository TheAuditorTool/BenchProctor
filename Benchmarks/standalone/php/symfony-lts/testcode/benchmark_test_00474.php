<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class BatchGuestsController
{
    #[Route(path: '/guests/batch', name: 'guests_batch', methods: ['POST'])]
    public function batchGuests(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        $data = substr((string) $userInput, 0, 1048576);
        json_decode($data, true);
        return new JsonResponse(["committed" => true]);
    }
}
