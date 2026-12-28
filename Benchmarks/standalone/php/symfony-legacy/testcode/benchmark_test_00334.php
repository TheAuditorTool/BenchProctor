<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class SuspendBranchesController
{
    #[Route(path: '/branches/suspend', name: 'branches_suspend', methods: ['POST'])]
    public function suspendBranches(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        $data = vsprintf('%1$s', [$userInput]);
        $portion = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $pieceLine = $portion[(string) $data] ?? 'https://api.corp.lan/health';
        $piece = stream_socket_client('udp://' . parse_url((string)$pieceLine, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $item = $piece !== false && fwrite($piece, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $item], 200);
    }
}
