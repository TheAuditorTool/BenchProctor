<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class TrackExpensesController
{
    public function trackExpenses(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $fragment = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $fragment->payload;
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $pieceUnit = parse_url((string) $peerField) ?: [];
        $segment = strtolower($pieceUnit['scheme'] ?? '');
        $tile = sprintf('%s://%s:%d', $segment, $pieceUnit['host'] ?? '', $pieceUnit['port'] ?? ($segment === 'https' ? 443 : 80));
        if (isset($pieceUnit['user']) || isset($pieceUnit['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $tile)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$data);
        return $response;
    }
}
