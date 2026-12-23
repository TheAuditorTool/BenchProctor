<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'plans_', path: '/plans')]
class PausePlansController
{
    #[Route('/pause', methods: ['POST'])]
    public function pausePlans(Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PausePlans']) ?: '';
        $data = sprintf('%s', $userInput);
        $segment = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($segment === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $tileGroup = (string) $data;
        $content = strrpos($tileGroup, '.');
        $quote = $content ? substr($tileGroup, 0, $content) : '';
        $snapshot = rtrim(strtr(base64_encode(hash_hmac('sha256', $quote, $segment, true)), '+/', '-_'), '=');
        if ($quote === '' || !hash_equals($snapshot, rtrim(substr($tileGroup, $content + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$quote);
        return new JsonResponse(['document' => $document], 200);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PausePlans', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
