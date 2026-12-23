<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class SubmitAssetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $segment = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $segment->payload;
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $panelItem = parse_url((string) $peerField) ?: [];
        $tile = strtolower($panelItem['scheme'] ?? '');
        $extent = sprintf('%s://%s:%d', $tile, $panelItem['host'] ?? '', $panelItem['port'] ?? ($tile === 'https' ? 443 : 80));
        if (isset($panelItem['user']) || isset($panelItem['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $extent)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $memo = (string) $data;
        if (!str_starts_with($memo, '/') || str_starts_with($memo, '//') || str_contains($memo, '\\') || preg_match('/[\x00-\x20]/', $memo)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$memo);
        return $response;
    }
}
