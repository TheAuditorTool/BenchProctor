<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'units_', path: '/units')]
class UnlockUnitsController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockUnits(Request $request, Connection $conn)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $field = ['value' => $userInput];
        $data = $field['value'] ?? '';
        $samplePanel = file_get_contents('/dev/urandom', false, null, 0, 16);
        $token = bin2hex($samplePanel);
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['reset:' . (string)$data, hash('sha256', (string)$token)]);
        return new JsonResponse(['reset' => 'sent'], 200);
    }
}
