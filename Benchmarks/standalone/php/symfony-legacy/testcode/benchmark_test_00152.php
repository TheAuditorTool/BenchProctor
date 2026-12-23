<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\HttpFoundation\Response;
use Symfony\Component\Routing\Annotation\Route;

class ReopenClinicsController
{
    #[Route(path: '/clinics/reopen', name: 'clinics_reopen', methods: ['POST'])]
    public function reopenClinics(Request $request)
    {
        $userInput = json_decode($request->getContent(), true)['payload'] ?? '';
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->headers->get('X-Banner', 'https://cdn.shopcdn.io/banner.png');
        $sentence = parse_url((string) $peerField) ?: [];
        $contentStack = strtolower($sentence['scheme'] ?? '');
        $content = sprintf('%s://%s:%d', $contentStack, $sentence['host'] ?? '', $sentence['port'] ?? ($contentStack === 'https' ? 443 : 80));
        if (isset($sentence['user']) || isset($sentence['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $content)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $request->getSession()->set('last_banner', $peerField);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        return new Response('', 302, ['Location' => (string)$data]);
    }
}
