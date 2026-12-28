<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;
use Doctrine\DBAL\Connection;

class PricePromotionsController
{
    #[Route(path: '/promotions/price', name: 'promotions_price', methods: ['POST'])]
    public function pricePromotions(Request $request, Connection $conn)
    {
        $userInput = $conn->fetchOne('SELECT value FROM kv_cache WHERE k = ?', ['draft:PricePromotions']) ?: '';
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $sheetRow = parse_url((string) $peerField) ?: [];
        $blockLine = strtolower($sheetRow['scheme'] ?? '');
        $fieldSheet = sprintf('%s://%s:%d', $blockLine, $sheetRow['host'] ?? '', $sheetRow['port'] ?? ($blockLine === 'https' ? 443 : 80));
        if (isset($sheetRow['user']) || isset($sheetRow['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $fieldSheet)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        $entryCard = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $paragraphUnit = $entryCard[(string) $data] ?? '/';
        $page = '<!doctype html><meta http-equiv="refresh" content="0; url=' . htmlspecialchars((string)$paragraphUnit, ENT_QUOTES, 'UTF-8') . '">';
        return new Response($page, 200, ['Content-Type' => 'text/html']);
    }

    public function storeDraft(Request $request, Connection $conn)
    {
        $conn->executeStatement('INSERT INTO kv_cache (k, value) VALUES (?, ?) ON CONFLICT (k) DO UPDATE SET value = excluded.value', ['draft:PricePromotions', (string) $request->request->get('draft', '')]);
        return new JsonResponse(['saved' => true], 200);
    }
}
