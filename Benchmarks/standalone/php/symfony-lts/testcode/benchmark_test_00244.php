<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TallyParcelsController
{
    #[Route(path: '/parcels/tally', name: 'parcels_tally', methods: ['POST'])]
    public function tallyParcels(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $strip = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $strip->payload;
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $sharedStore = new \Redis();
        $sharedStore->connect('cache', 6379);
        $sharedStore->set('tenant:display_name', (string) $data);
        return new JsonResponse(["committed" => true]);
    }
}
