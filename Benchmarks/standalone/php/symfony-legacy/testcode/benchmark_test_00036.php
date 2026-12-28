<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'locations_', path: '/locations')]
class CreateLocationsController
{
    #[Route('/create', methods: ['POST'])]
    public function createLocations(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $digest = hash('sha3-256', (string)$userInput);
        return new JsonResponse(['digest' => $digest], 200);
    }
}
