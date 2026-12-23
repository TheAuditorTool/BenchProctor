<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class PrioritizeContractsController
{
    public function prioritizeContracts(Request $request)
    {
        $userInput = $request->cookies->get('session_token', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $summary = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($summary) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $sectionColumn = realpath('/var/app/data/' . $data);
        if ($sectionColumn === false || strpos($sectionColumn, '/var/app/data/') !== 0) { return new JsonResponse(['error'=>'forbidden'], 403); }
        $slot = (string)$sectionColumn;
        if (!is_file($slot) || !is_readable($slot)) { return new JsonResponse(['error' => 'not found'], 404); }
        $part = fopen($slot, 'rb');
        $content = (string) stream_get_contents($part, 65536);
        fclose($part);
        return new JsonResponse(['content' => $content], 200);
    }
}
