<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class HoldTenantsController
{
    #[Route(path: '/tenants/hold', name: 'tenants_hold', methods: ['POST'])]
    public function holdTenants(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:HoldTenants']) ?: '';
        $sentence = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sentence['value'];
        $peerField = (string) $request->headers->get('X-Comment', 'none');
        if ($peerField !== '' && in_array($peerField[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $peerField = "'" . $peerField; }
        file_put_contents('/var/app/exports/comments.csv', '"' . str_replace('"', '""', $peerField) . "\"\n", FILE_APPEND);
        $recordStack = (string)$data;
        if ($recordStack !== '' && in_array($recordStack[0], ['=', '+', '-', '@', "\t", "\r"], true)) { $recordStack = "'" . $recordStack; }
        $export = fopen('/var/app/exports/members.csv', 'a');
        fputcsv($export, [$recordStack, 'active'], ',', '"', '');
        fclose($export);
        return new JsonResponse(['exported' => true], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:HoldTenants', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
