<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route(name: 'positions_', path: '/positions')]
class HoldPositionsController
{
    #[Route('/hold', methods: ['POST'])]
    public function holdPositions(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $block = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $block['value'];
        $peerField = (string) $request->query->get('ratio', '0.5');
        $peerProcessed = (float)$peerField;
        $cardRecord = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$cardRecord . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['ratio' => $peerProcessed, 'result' => $result], 200);
    }
}
