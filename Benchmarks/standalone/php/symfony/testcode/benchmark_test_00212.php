<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'partners_', path: '/partners')]
class PausePartnersController
{
    #[Route('/pause', methods: ['POST'])]
    public function pausePartners(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $cell = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $cell['value'];
        $peerField = (string) $request->headers->get('X-Panel', 'status');
        $remarkItem = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $caption = $remarkItem[(string) $peerField] ?? 'https://api.corp.lan/health';
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $snapshot = 0; $sentence = '';
        fsockopen((string) parse_url((string)$data, PHP_URL_HOST), 80, $snapshot, $sentence, 30);
        return new JsonResponse(["panel" => $caption, "committed" => true]);
    }
}
