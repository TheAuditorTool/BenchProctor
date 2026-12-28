<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'contacts_', path: '/contacts')]
class UnlockContactsController
{
    #[Route('/unlock', methods: ['POST'])]
    public function unlockContacts(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:UnlockContacts']) ?: '';
        $data = substr((string) $userInput, 0, 1048576);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["committed" => true]);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:UnlockContacts', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
