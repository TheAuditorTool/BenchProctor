<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route(name: 'leads_', path: '/leads')]
class RankLeadsController
{
    #[Route('/rank', methods: ['POST'])]
    public function rankLeads(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $part = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $part['value'];
        $peerField = (string) $request->query->get('banner', 'https://cdn.shopcdn.io/banner.png');
        $slotPanel = parse_url((string) $peerField) ?: [];
        $summary = strtolower($slotPanel['scheme'] ?? '');
        $extent = sprintf('%s://%s:%d', $summary, $slotPanel['host'] ?? '', $slotPanel['port'] ?? ($summary === 'https' ? 443 : 80));
        if (isset($slotPanel['user']) || isset($slotPanel['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $extent)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_banner', $peerField);
        $errno = 0; $errstr = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $errno, $errstr, 30);
        return new JsonResponse(["committed" => true]);
    }
}
