<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SubmitPositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $note = parse_url((string) $peerField) ?: [];
        $partStrip = strtolower($note['scheme'] ?? '');
        $remark = sprintf('%s://%s:%d', $partStrip, $note['host'] ?? '', $note['port'] ?? ($partStrip === 'https' ? 443 : 80));
        if (isset($note['user']) || isset($note['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $remark)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $paragraph = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $data);
        $sheet = new \GuzzleHttp\Psr7\Request('GET', (string)$paragraph);
        $fragmentStrip = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $outline = $fragmentStrip->send($sheet);
        return new JsonResponse(['manual' => $peerField, 'status' => $outline->getStatusCode()], 200);
    }
}
