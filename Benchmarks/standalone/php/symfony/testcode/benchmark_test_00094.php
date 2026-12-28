<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class SummarizeReceiptsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Accept', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('next', '/orders');
        $item = (string) $peerField;
        if (!str_starts_with($item, '/') || str_starts_with($item, '//') || str_contains($item, '\\') || preg_match('/[\x00-\x20]/', $item)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        $request->getSession()->set('last_next', $item);
        $remarkBlock = ['home' => '/', 'orders' => '/orders', 'account' => '/account/settings'];
        $sample = $remarkBlock[(string) $data] ?? '/';
        return new Response('', 302, ['Location' => (string)$sample]);
    }
}
