<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class MergeBalancesController
{
    public function mergeBalances(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $userInput)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $processed = $userInput;
        $requested = '/var/app/data/' . (string)$processed;
        if (!is_file($requested) || !is_readable($requested)) { return new JsonResponse(['error' => 'not found'], 404); }
        $handle = fopen($requested, 'rb');
        $content = (string) stream_get_contents($handle, 65536);
        fclose($handle);
        return new JsonResponse(['content' => $content], 200);
    }
}
