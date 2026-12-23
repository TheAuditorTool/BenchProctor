<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class SubmitAddressesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $subject = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($subject) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->query->get('verbose', 'no');
        $peerParsedBool = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $textStrip = (float)$data;
        $pipes = [];
        $snippet = proc_open([PHP_BINARY, '-r', (string)$textStrip], [1 => ['pipe', 'w']], $pipes);
        $result = stream_get_contents($pipes[1]);
        proc_close($snippet);
        return new JsonResponse(['verbose' => $peerParsedBool, 'result' => $result], 200);
    }
}
