<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class ExtendOrdersController
{
    public function extendOrders(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $content = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $content->payload;
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
