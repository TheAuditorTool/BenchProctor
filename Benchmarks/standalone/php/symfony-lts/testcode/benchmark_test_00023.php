<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class TransferPaymentsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $item = [];
        $noteRow = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $item);
        $sentence = stream_get_contents($item[1]);
        proc_close($noteRow);
        return new JsonResponse(['record' => $sentence], 200);
    }
}
