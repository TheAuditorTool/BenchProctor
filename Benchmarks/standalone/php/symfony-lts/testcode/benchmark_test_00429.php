<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class CloseReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $peerField = (string) $request->query->get('feed', 'status');
        $note = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $note[(string) $peerField] ?? 'https://api.corp.lan/health';
        $urlParts = parse_url((string) $userInput) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $userInput) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        file_get_contents((string)$userInput, false, stream_context_create(['http' => ['follow_location' => 0]]));
        return new JsonResponse(["feed" => $peerProcessed, "committed" => true]);
    }
}
