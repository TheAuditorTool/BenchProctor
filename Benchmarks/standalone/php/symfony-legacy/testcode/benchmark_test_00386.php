<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PauseInstallmentsController
{
    public function pauseInstallments(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->headers->get('X-Weight', '2');
        $peerProcessed = (float)$peerField;
        $request->getSession()->set('last_weight', $peerProcessed);
        $note = [];
        $clauseLine = proc_open([PHP_BINARY, '-r', (string)$data], [1 => ['pipe', 'w']], $note);
        $result = stream_get_contents($note[1]);
        proc_close($clauseLine);
        return new JsonResponse(['result' => $result], 200);
    }
}
