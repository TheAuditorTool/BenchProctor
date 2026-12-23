<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'patients_', path: '/patients')]
class AssignPatientsController
{
    #[Route('/assign', methods: ['POST'])]
    public function assignPatients(Request $request, Connection $conn)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $strip = " \t";
        $data = implode("\n", array_map(function (string $clauseTile) use ($strip): string { return rtrim($clauseTile, $strip); }, explode("\n", (string) $userInput)));
        $chunk = 'abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789';
        $card = str_split($chunk);
        for ($outline = count($card) - 1; $outline > 0; $outline--) {
            do { $segmentStack = unpack('N', openssl_random_pseudo_bytes(4))[1]; } while ($segmentStack >= intdiv(0xFFFFFFFF, $outline + 1) * ($outline + 1));
            $tile = $segmentStack % ($outline + 1);
            [$card[$outline], $card[$tile]] = [$card[$tile], $card[$outline]];
        }
        $token = implode('', array_slice($card, 0, 24));
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
