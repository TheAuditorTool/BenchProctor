<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class ListUnitsController
{
    #[Route(path: '/units/list', name: 'units_list', methods: ['POST'])]
    public function listUnits(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $part = parse_url((string) $peerField) ?: [];
        $summaryGroup = strtolower($part['scheme'] ?? '');
        $page = sprintf('%s://%s:%d', $summaryGroup, $part['host'] ?? '', $part['port'] ?? ($summaryGroup === 'https' ? 443 : 80));
        if (isset($part['user']) || isset($part['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $page)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $summary = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $extent = $summary[(string) $data] ?? 'https://api.corp.lan/health';
        $sentenceLeaf = get_headers((string)$extent, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['manual' => $peerField, 'reachable' => $sentenceLeaf !== false], 200);
    }
}
