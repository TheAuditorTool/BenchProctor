<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ScheduleContractsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $detail = [];
        $detail[] = (string) $userInput;
        $data = implode('', $detail);
        $peerField = (string) $request->headers->get('X-Compact', 'yes');
        $recordBatch = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$data . PHP_EOL);
        fclose($stderr);
        return new JsonResponse(["compact" => $recordBatch, "committed" => true]);
    }
}
