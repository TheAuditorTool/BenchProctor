<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class HoldInvoicesController
{
    #[Route(path: '/invoices/hold', name: 'invoices_hold', methods: ['POST'])]
    public function holdInvoices(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $portion = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $portion['value'];
        $peerField = (string) $request->query->get('banner', 'https://cdn.shopcdn.io/banner.png');
        $snapshotRecord = parse_url((string) $peerField) ?: [];
        $excerpt = strtolower($snapshotRecord['scheme'] ?? '');
        $strip = sprintf('%s://%s:%d', $excerpt, $snapshotRecord['host'] ?? '', $snapshotRecord['port'] ?? ($excerpt === 'https' ? 443 : 80));
        if (isset($snapshotRecord['user']) || isset($snapshotRecord['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $strip)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_banner', $peerField);
        $summary = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $summaryPart = $summary[(string) $data] ?? 'https://api.corp.lan/health';
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$summaryPart, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return new JsonResponse(["committed" => true]);
    }
}
