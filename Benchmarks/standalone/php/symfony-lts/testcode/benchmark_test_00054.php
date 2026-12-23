<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class PublishDriversController
{
    #[Route(path: '/drivers/publish', name: 'drivers_publish', methods: ['POST'])]
    public function publishDrivers(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        ['value' => $data] = ['value' => $userInput];
        $peerField = (string) $request->query->get('manual', 'https://cdn.shopcdn.io/manual.pdf');
        $note = parse_url((string) $peerField) ?: [];
        $passageBatch = strtolower($note['scheme'] ?? '');
        $paragraph = sprintf('%s://%s:%d', $passageBatch, $note['host'] ?? '', $note['port'] ?? ($passageBatch === 'https' ? 443 : 80));
        if (isset($note['user']) || isset($note['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $peerField) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $paragraph)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $remark = new \GuzzleHttp\Psr7\Request('GET', (string)$data);
        $heading = new \GuzzleHttp\Client(['timeout' => 5, 'allow_redirects' => false]);
        $excerptCard = $heading->send($remark);
        return new JsonResponse(['manual' => $peerField, 'status' => $excerptCard->getStatusCode()], 200);
    }
}
