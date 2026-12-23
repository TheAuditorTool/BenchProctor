<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Annotation\Route;

class HoldTransfersController
{
    #[Route(path: '/transfers/hold', name: 'transfers_hold', methods: ['POST'])]
    public function holdTransfers(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \GuzzleHttp\Psr7\Utils::streamFor(json_encode(['value' => $userInput]));
        $data = "{$userInput}";
        $piece = str_replace('../', '', (string) $data);
        $outlineRow = '/var/app/data/' . (string)$piece;
        if (!is_file($outlineRow) || !is_readable($outlineRow)) { return new JsonResponse(['error' => 'not found'], 404); }
        $subject = fopen($outlineRow, 'rb');
        $content = (string) stream_get_contents($subject, 65536);
        fclose($subject);
        return new JsonResponse(['content' => $content], 200);
    }
}
