<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

#[Route(name: 'segments_', path: '/segments')]
class CloseSegmentsController
{
    #[Route('/close', methods: ['POST'])]
    public function closeSegments(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:CloseSegments']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $sample = parse_url((string) $peerField) ?: [];
        $chunkTile = strtolower($sample['scheme'] ?? '');
        $snapshot = sprintf('%s://%s:%d', $chunkTile, $sample['host'] ?? '', $sample['port'] ?? ($chunkTile === 'https' ? 443 : 80));
        if (isset($sample['user']) || isset($sample['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $snapshot)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $remark = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$data, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($remark, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:CloseSegments', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
