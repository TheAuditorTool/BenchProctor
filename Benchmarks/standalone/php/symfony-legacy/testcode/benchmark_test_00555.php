<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

#[Route('/devices/submit', methods: ['POST'])]
class SubmitDevicesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->query->get('panel', 'status');
        $item = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $peerProcessed = $item[(string) $peerField] ?? 'https://api.corp.lan/health';
        $segmentRow = get_headers((string)$data, true, stream_context_create(['http' => ['method' => 'HEAD', 'follow_location' => 0, 'timeout' => 5]]));
        return new JsonResponse(['panel' => $peerProcessed, 'reachable' => $segmentRow !== false], 200);
    }
}
