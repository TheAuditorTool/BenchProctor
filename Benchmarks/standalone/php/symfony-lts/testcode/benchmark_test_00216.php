<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route('/wishlists/reconcile', methods: ['POST'])]
class ReconcileWishlistsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ReconcileWishlists']) ?: '';
        $clause = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $clause['value'];
        $slotLeaf = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $block = str_split($slotLeaf);
        for ($paragraph = count($block) - 1; $paragraph > 0; $paragraph--) {
            do { $posting = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($posting >= intdiv(0xFFFFFFFF, $paragraph + 1) * ($paragraph + 1));
            $cardRecord = $posting % ($paragraph + 1);
            [$block[$paragraph], $block[$cardRecord]] = [$block[$cardRecord], $block[$paragraph]];
        }
        $token = implode('', array_slice($block, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ReconcileWishlists', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
