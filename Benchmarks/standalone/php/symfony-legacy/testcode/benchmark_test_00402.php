<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;

class DuplicateEnrollmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $excerpt = ['value' => $userInput];
        $data = $excerpt['value'] ?? '';
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
