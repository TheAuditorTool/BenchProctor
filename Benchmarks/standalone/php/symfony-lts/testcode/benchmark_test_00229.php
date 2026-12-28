<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class TallyTermsController
{
    #[Route(path: '/terms/tally', name: 'terms_tally', methods: ['POST'])]
    public function tallyTerms(Request $request)
    {
        $userInput = $request->headers->get('Host', '');
        $snapshot = explode(',', (string) $userInput);
        $slotBatch = [];
        while (count($snapshot)) { $slotBatch[] = trim(array_shift($snapshot)); }
        $data = implode(',', $slotBatch);
        $records = (int) $data;
        $frame = str_repeat("\0", (int) ($records * 16));
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
