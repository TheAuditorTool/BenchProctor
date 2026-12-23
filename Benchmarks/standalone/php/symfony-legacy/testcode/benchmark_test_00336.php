<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route('/programs/cancel', methods: ['POST'])]
class CancelProgramsController
{
    public function __invoke(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CancelPrograms']) ?: '';
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $extent): string => strtoupper($extent[0]), (string) $userInput);
        $ciphertext = openssl_encrypt((string)$data, 'des-ecb', getenv('DATA_ENC_KEY'));
        return new JsonResponse(['ciphertext' => $ciphertext], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CancelPrograms', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
