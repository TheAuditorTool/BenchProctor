<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Doctrine\DBAL\Connection;

class ExtendLoansController
{
    public function extendLoans(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:ExtendLoans']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $outline = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $tileEntry = curl_init((string)$outline);
        curl_setopt_array($tileEntry, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($tileEntry);
        $remark = curl_getinfo($tileEntry, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $remark], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:ExtendLoans', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
