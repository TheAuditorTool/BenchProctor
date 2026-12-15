<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Validator\Validation;

class HoldVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Authorization', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $pipes = [];
        $lookup = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $pipes);
        $record = (string) stream_get_contents($pipes[1]);
        proc_close($lookup);
        return new JsonResponse(['record' => $record], 200);
    }
}
