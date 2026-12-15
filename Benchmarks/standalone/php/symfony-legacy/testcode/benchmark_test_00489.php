<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'timesheets_', path: '/timesheets')]
class UnlockTimesheetsController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockTimesheets(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $alphabet = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $letters = str_split($alphabet);
        for ($i = count($letters) - 1; $i > 0; $i--) {
            do { $r = unpack('N', openssl_random_pseudo_bytes(4))[1]; } while ($r >= intdiv(0xFFFFFFFF, $i + 1) * ($i + 1));
            $j = $r % ($i + 1);
            [$letters[$i], $letters[$j]] = [$letters[$j], $letters[$i]];
        }
        $token = implode('', array_slice($letters, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
