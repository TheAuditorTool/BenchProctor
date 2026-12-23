<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'wishlists_', path: '/wishlists')]
class ApproveWishlistsController
{
    #[Route('/approve', methods: ['POST'])]
    public function approveWishlists(Request $request, Connection $conn)
    {
        $userInput = $request->query->get('id', '');
        $entry = ['value' => $userInput];
        $data = $entry['value'] ?? '';
        $token = bin2hex((new \Random\Randomizer(new \Random\Engine\Secure()))->getBytes(32));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
