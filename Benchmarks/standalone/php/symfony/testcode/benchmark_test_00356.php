<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'deliveries_', path: '/deliveries')]
class UnlockDeliveriesController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockDeliveries(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $digest = hash_hmac('sha256', (string)$data, (string) getenv('DIGEST_KEY'));
        return new JsonResponse(['digest' => $digest], 200);
    }
}
