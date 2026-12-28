<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class PinPromotionsController
{
    public function pinPromotions(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $summary = parse_url((string) $peerField) ?: [];
        $slotBlock = strtolower($summary['scheme'] ?? '');
        $sheet = sprintf('%s://%s:%d', $slotBlock, $summary['host'] ?? '', $summary['port'] ?? ($slotBlock === 'https' ? 443 : 80));
        if (isset($summary['user']) || isset($summary['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $sheet)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        return new RedirectResponse($data);
    }
}
