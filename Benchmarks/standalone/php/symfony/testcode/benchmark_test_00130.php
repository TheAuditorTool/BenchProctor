<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class UpdateLotsController
{
    #[Route(path: '/lots/update', name: 'lots_update', methods: ['POST'])]
    public function updateLots(Request $request)
    {
        $userInput = $request->request->get('field', '');
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$data . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
