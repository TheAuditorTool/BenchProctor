<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;

class PublishListingsController
{
    #[Route(path: '/listings/publish', name: 'listings_publish', methods: ['POST'])]
    public function publishListings(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        $part = function ($noteLine): string { return trim((string) $noteLine); };
        $data = $part($userInput);
        $peerField = (string) $request->headers->get('X-Order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $request->getSession()->set('last_order', $peerField);
        return new Response('<div>' . $data . '</div>', 200, ['Content-Type' => 'text/html']);
    }
}
