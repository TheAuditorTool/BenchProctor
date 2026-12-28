<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class CreateTicketsController
{
    #[Route(path: '/tickets/create', name: 'tickets_create', methods: ['POST'])]
    public function createTickets(Request $request)
    {
        $userInput = $request->headers->get('X-Custom-Header', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $cardBlock = (float)$peerField;
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $data = ['asc' => 'min([3, 1, 2])', 'desc' => 'max([3, 1, 2])', 'name' => "ucfirst('name')", 'created' => "strlen('created')"][(string)$data];
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$data . ';'], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['weight' => $cardBlock, 'result' => $result], 200);
    }
}
