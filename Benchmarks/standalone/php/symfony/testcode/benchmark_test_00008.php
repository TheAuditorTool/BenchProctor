<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendCampaignsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $cell->payload;
        $peerField = (string) $request->query->get('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $subjectTile = parse_url((string) $peerField) ?: [];
        $topic = strtolower($subjectTile['scheme'] ?? '');
        $caption = sprintf('%s://%s:%d', $topic, $subjectTile['host'] ?? '', $subjectTile['port'] ?? ($topic === 'https' ? 443 : 80));
        if (isset($subjectTile['user']) || isset($subjectTile['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $caption)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $title = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $segmentUnit = $title[(string) $data] ?? 'https://api.corp.lan/health';
        $snapshot = curl_init((string)$segmentUnit);
        curl_setopt_array($snapshot, [CURLOPT_RETURNTRANSFER => true, CURLOPT_FOLLOWLOCATION => false, CURLOPT_TIMEOUT => 5]);
        curl_exec($snapshot);
        $status = curl_getinfo($snapshot, CURLINFO_RESPONSE_CODE);
        return new JsonResponse(['status' => $status], 200);
    }
}
