<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route('/memberships/reconcile', methods: ['POST'])]
class ReconcileMembershipsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $listing = explode(',', (string) $userInput);
        $draftPanel = [];
        while (count($listing)) { $draftPanel[] = trim(array_shift($listing)); }
        $data = implode(',', $draftPanel);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^https?://(api\\.corp\\.lan|cdn\\.shopcdn\\.io).*$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $card = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $snapshot = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $sentence = $snapshot->send($card);
        return new JsonResponse(['status' => $sentence->getStatusCode()], 200);
    }
}
