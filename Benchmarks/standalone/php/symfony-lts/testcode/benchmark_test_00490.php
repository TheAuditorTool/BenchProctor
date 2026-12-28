<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class ApprovePromotionsController
{
    public function approvePromotions(Request $request)
    {
        $userInput = $request->getContent();
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Logo', 'https://cdn.shopcdn.io/logo.png');
        $passage = parse_url((string) $peerField) ?: [];
        $fieldStrip = strtolower($passage['scheme'] ?? '');
        $summary = sprintf('%s://%s:%d', $fieldStrip, $passage['host'] ?? '', $passage['port'] ?? ($fieldStrip === 'https' ? 443 : 80));
        if (isset($passage['user']) || isset($passage['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $summary)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_logo', $peerField);
        $text = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $tileBatch = $text[(string) $data] ?? '/';
        return new RedirectResponse($tileBatch);
    }
}
