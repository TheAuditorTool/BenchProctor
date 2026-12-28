<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class FinalizeGrantsController
{
    public function finalizeGrants(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:FinalizeGrants']) ?: '';
        $data = vsprintf('%1$s', [$userInput]);
        $item = max(0, min((int)$data, 1048576));
        $itemPage = (int) $item;
        $excerpt = new \SplFixedArray((int) ($itemPage * 8));
        return new JsonResponse(['slots' => $excerpt->getSize()], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:FinalizeGrants', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
