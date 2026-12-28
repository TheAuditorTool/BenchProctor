<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class SummarizeLessonsController
{
    public function summarizeLessons(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-Host', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $record = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $record['value'];
        $peerField = (string) $request->query->get('ratio', '0.5');
        $peerProcessed = (float)$peerField;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$data . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['ratio' => $peerProcessed, 'result' => $result], 200);
    }
}
