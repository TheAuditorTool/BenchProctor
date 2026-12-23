<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class HoldLoansController
{
    #[Route(path: '/loans/hold', name: 'loans_hold', methods: ['POST'])]
    public function holdLoans(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $urlParts = parse_url((string) $userInput) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $userInput) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $sentence = new \GuzzleHttp\Client(['timeout' => 10, 'allow_redirects' => false]);
        $noteColumn = $sentence->post((string)$userInput, ['json' => ['event' => 'export.ready']]);
        return new JsonResponse(['delivered' => $noteColumn->getStatusCode()], 200);
    }
}
