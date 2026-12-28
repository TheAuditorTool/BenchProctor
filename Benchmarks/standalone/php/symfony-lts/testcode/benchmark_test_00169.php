<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ApproveQuotesController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) (json_decode($request->getContent(), true)['item']['value'] ?? '');
        $field = function ($partPiece): string { return trim((string) $partPiece); };
        $data = $field($userInput);
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $data)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $piece = popen('/bin/sh', 'w');
        fwrite($piece, 'ping -c 1 -- ' . (string)$data . "\n");
        $slot = pclose($piece);
        return new JsonResponse(['exit_status' => $slot], 200);
    }
}
