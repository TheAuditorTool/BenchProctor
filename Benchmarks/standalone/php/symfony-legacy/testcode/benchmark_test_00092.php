<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class EstimateTicketsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$userInput], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['result' => $result], 200);
    }
}
