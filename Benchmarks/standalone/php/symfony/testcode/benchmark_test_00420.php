<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Attribute\Route;
use Doctrine\DBAL\Connection;

class PrioritizeCategoriesController
{
    #[Route(path: '/categories/prioritize', name: 'categories_prioritize', methods: ['POST'])]
    public function prioritizeCategories(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PrioritizeCategories']) ?: '';
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $fragment = parse_url((string) $peerField) ?: [];
        $remarkRow = strtolower($fragment['scheme'] ?? '');
        $itemEntry = sprintf('%s://%s:%d', $remarkRow, $fragment['host'] ?? '', $fragment['port'] ?? ($remarkRow === 'https' ? 443 : 80));
        if (isset($fragment['user']) || isset($fragment['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $itemEntry)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $excerptUnit = (string) $data;
        if (!str_starts_with($excerptUnit, '/') || str_starts_with($excerptUnit, '//') || str_contains($excerptUnit, '\\') || preg_match('/[\x00-\x20]/', $excerptUnit)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $remarkStack = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$excerptUnit, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($remarkStack, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PrioritizeCategories', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
