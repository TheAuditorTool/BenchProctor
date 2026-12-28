<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/vouchers/reserve', methods: ['POST'])]
class ReserveVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $snapshot = function ($tileRecord): string { return trim((string) $tileRecord); };
        $data = $snapshot($userInput);
        $peerField = (string) $request->query->get('next', 'home');
        $phrase = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $contentTile = $phrase[(string) $peerField] ?? '/';
        $request->getSession()->set('last_next', $contentTile);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        return new RedirectResponse($data);
    }
}
