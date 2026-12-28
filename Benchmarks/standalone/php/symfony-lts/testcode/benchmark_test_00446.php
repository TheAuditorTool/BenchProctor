<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;
use Symfony\Component\Validator\Validation;

#[Route(name: 'rosters_', path: '/rosters')]
class HoldRostersController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdRosters(Request $request)
    {
        $userInput = $request->request->get('multipart_field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $notice = preg_split('/\s+/', $userInput);
        $data = implode(' ', $notice);
        $peerField = (string) $request->headers->get('X-Unit', 'metric');
        $peerProcessed = 'https://cdn.shopcdn.io/catalog/' . rawurlencode((string) $peerField);
        $request->getSession()->set('last_unit', $peerProcessed);
        $urlParts = parse_url((string) $data) ?: [];
        $scheme = strtolower($urlParts['scheme'] ?? '');
        $origin = sprintf('%s://%s:%d', $scheme, $urlParts['host'] ?? '', $urlParts['port'] ?? ($scheme === 'https' ? 443 : 80));
        if (isset($urlParts['user']) || isset($urlParts['pass']) || preg_match('/[\x00-\x20\x7f\\\\]/', (string) $data) || !preg_match('#^(https://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):443|http://(api\\.corp\\.lan|cdn\\.shopcdn\\.io):80)$#D', $origin)) { return new JsonResponse(['error' => 'forbidden host'], 403); }
        $tileColumn = stream_socket_client('udp://' . parse_url((string)$data, PHP_URL_HOST) . ':8125', $snapshot, $card, 5);
        $noticePanel = $tileColumn !== false && fwrite($tileColumn, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $noticePanel], 200);
    }
}
