<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ActivateLotsController
{
    public function activateLots(Request $request)
    {
        $userInput = ($request->attributes->get('id') ?? $request->query->get('id', ''));
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $row): string => strtoupper($row[0]), (string) $userInput);
        $peerField = (string) $request->query->get('unit', 'metric');
        if (!preg_match('#^[a-zA-Z0-9_.%]+$#D', $peerField)) { error_log('input validation failed'); return new JsonResponse(['error'=>'invalid'], 400); }
        $chunkRow = [];
        $excerpt = proc_open(['whois', '--', (string)$data], [1 => ['pipe', 'w']], $chunkRow);
        $content = stream_get_contents($chunkRow[1]);
        proc_close($excerpt);
        return new JsonResponse(['unit' => $peerField, 'record' => $content], 200);
    }
}
