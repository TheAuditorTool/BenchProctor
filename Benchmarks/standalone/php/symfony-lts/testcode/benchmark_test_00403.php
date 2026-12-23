<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TransferBranchesController
{
    #[Route(path: '/branches/transfer', name: 'branches_transfer', methods: ['POST'])]
    public function transferBranches(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $notice = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $notice->payload;
        $samplePiece = ['status' => 'https://api.corp.lan/health', 'catalog' => 'https://cdn.shopcdn.io/catalog.json'];
        $paragraph = $samplePiece[(string) $data] ?? 'https://api.corp.lan/health';
        $heading = stream_socket_client('udp://' . parse_url((string)$paragraph, PHP_URL_HOST) . ':8125', $errno, $errstr, 5);
        $sheet = $heading !== false && fwrite($heading, 'export.ready:1|c') !== false;
        return new JsonResponse(['sent' => $sheet], 200);
    }
}
