<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;

class ReserveAppointmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Origin', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->headers->get('X-Manual', 'https://cdn.shopcdn.io/manual.pdf');
        $snapshot = parse_url((string) $peerField) ?: [];
        $draftRow = strtolower($snapshot['scheme'] ?? '');
        $page = sprintf('%s://%s:%d', $draftRow, $snapshot['host'] ?? '', $snapshot['port'] ?? ($draftRow === 'https' ? 443 : 80));
        if (isset($snapshot['user']) || isset($snapshot['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $page)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_manual', $peerField);
        $text = (string) $data;
        if (!str_starts_with($text, '/') || str_starts_with($text, '//') || str_contains($text, '\\') || preg_match('/[\x00-\x20]/', $text)) { return new JsonResponse(['error' => 'invalid redirect'], 400); }
        return new Response('', 302, ['Location' => (string)$text]);
    }
}
