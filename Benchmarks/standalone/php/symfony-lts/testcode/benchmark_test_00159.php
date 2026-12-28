<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

#[Route('/leases/rank', methods: ['POST'])]
class RankLeasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        preg_match('/\A(.*)\z/s', (string) $userInput, $summary);
        $data = $summary[1];
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
