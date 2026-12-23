<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class ReviewProposalsController
{
    #[Route(path: '/proposals/review/{id<.+>}', name: 'proposals_review', methods: ['POST'])]
    public function reviewProposals(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        [$data] = explode("\0", (string) $userInput, 2);
        $token = sodium_bin2base64(file_get_contents('/dev/urandom', false, null, 0, 24), SODIUM_BASE64_VARIANT_URLSAFE_NO_PADDING);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
