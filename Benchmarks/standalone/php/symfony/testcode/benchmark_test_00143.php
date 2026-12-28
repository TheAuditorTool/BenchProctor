<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class UnlockPledgesController
{
    public function __invoke(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('User-Agent', '');
        $field = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $field->payload;
        $slotColumn = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $quote = str_split($slotColumn);
        for ($part = count($quote) - 1; $part > 0; $part--) {
            do { $panel = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($panel >= intdiv(0xFFFFFFFF, $part + 1) * ($part + 1));
            $itemRow = $panel % ($part + 1);
            [$quote[$part], $quote[$itemRow]] = [$quote[$itemRow], $quote[$part]];
        }
        $token = implode('', array_slice($quote, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
