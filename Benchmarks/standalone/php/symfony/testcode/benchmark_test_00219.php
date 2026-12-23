<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\RedirectResponse;

class ReschedulePaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $snapshot = preg_split('/\s+/', $userInput);
        $data = implode(' ', $snapshot);
        $peerField = (string) $request->query->get('back', 'orders');
        $captionPage = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $listing = $captionPage[(string) $peerField] ?? '/';
        $request->getSession()->set('last_back', $listing);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $response = new RedirectResponse('/account');
        $response->setTargetUrl((string)$data);
        return $response;
    }
}
