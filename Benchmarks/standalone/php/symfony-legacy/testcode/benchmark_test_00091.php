<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class DuplicateSuppliersController
{
    public function duplicateSuppliers(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:DuplicateSuppliers']) ?: '';
        $title = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $title['value'];
        $digest = sodium_bin2hex(sodium_crypto_generichash((string)$data));
        return new JsonResponse(['digest' => $digest], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:DuplicateSuppliers', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
