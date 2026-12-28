<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class BatchTeamsController
{
    public function batchTeams(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $item = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $item->payload;
        $contentStack = max(0, min((int)$data, 1048576));
        $records = (int) $contentStack;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
