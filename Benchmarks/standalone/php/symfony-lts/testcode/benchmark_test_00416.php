<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PublishSubscriptionsController
{
    #[Route(path: '/subscriptions/publish', name: 'subscriptions_publish', methods: ['POST'])]
    public function publishSubscriptions(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PublishSubscriptions']) ?: '';
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $remark = [];
        $titleStrip = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $remark);
        $result = stream_get_contents($remark[1]);
        proc_close($titleStrip);
        return new JsonResponse(['result' => $result], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PublishSubscriptions', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
