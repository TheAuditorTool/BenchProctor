<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/inspections/batch', methods: ['POST'])]
class BatchInspectionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('panel', 'status');
        $piece = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $piece[(string) $peerField] ?? 'https://api.corp.lan/health';
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $contentRow = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['panel' => $peerProcessed, 'reachable' => $contentRow !== false], 200);
    }
}
