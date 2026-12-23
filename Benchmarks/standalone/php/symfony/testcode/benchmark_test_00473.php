<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class UnlockLeadsController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        $data = vsprintf('%1$s', [$userInput]);
        $fragment = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $blockPiece = str_split($fragment);
        for ($caption = count($blockPiece) - 1; $caption > 0; $caption--) {
            $slot = random_int(0, $caption);
            [$blockPiece[$caption], $blockPiece[$slot]] = [$blockPiece[$slot], $blockPiece[$caption]];
        }
        $token = implode('', array_slice($blockPiece, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
