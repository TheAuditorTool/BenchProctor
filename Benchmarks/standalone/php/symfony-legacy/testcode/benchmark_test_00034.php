<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class HoldParcelsController
{
    #[Route(path: '/parcels/hold', name: 'parcels_hold', methods: ['POST'])]
    public function holdParcels(Request $request, Connection $conn)
    {
        $userInput = $request->getContent();
        $detail = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $detail->payload;
        $panelExtent = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $chunk = str_split($panelExtent);
        for ($section = count($chunk) - 1; $section > 0; $section--) {
            do { $portion = unpack('N', file_get_contents('/dev/urandom', false, null, 0, 4))[1]; } while ($portion >= intdiv(0xFFFFFFFF, $section + 1) * ($section + 1));
            $remarkStrip = $portion % ($section + 1);
            [$chunk[$section], $chunk[$remarkStrip]] = [$chunk[$remarkStrip], $chunk[$section]];
        }
        $token = implode('', array_slice($chunk, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
