<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $sheet = preg_split('/\s+/', $userInput);
        $data = implode(' ', $sheet);
        $panelPart = (float)$data;
        $row = [];
        $outline = proc_open([PHP_BINARY, '-r', (string)$panelPart], [1 => ['pipe', 'w']], $row);
        $result = stream_get_contents($row[1]);
        proc_close($outline);
        return new JsonResponse(['result' => $result], 200);
    }
}
