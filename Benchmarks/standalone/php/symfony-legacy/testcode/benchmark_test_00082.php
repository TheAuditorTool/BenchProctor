<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class SuspendSurveysController
{
    public function suspendSurveys(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $posting = parse_url((string) $peerField) ?: [];
        $segmentBatch = strtolower($posting['scheme'] ?? '');
        $quote = sprintf('%s://%s:%d', $segmentBatch, $posting['host'] ?? '', $posting['port'] ?? ($segmentBatch === 'https' ? 443 : 80));
        if (isset($posting['user']) || isset($posting['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $quote)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_banner', $peerField);
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
