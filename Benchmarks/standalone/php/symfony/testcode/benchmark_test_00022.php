<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class SummarizeAddressesController
{
    #[Route(path: '/addresses/summarize', name: 'addresses_summarize', methods: ['POST'])]
    public function summarizeAddresses(Request $request)
    {
        $userInput = $request->headers->get('Referer', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $records = (int) $data;
        $frameBytes = $records * 16;
        if (!is_int($frameBytes)) { return new JsonResponse(['error' => 'quantity too large'], 400); }
        $frame = str_repeat("\0", $frameBytes);
        return new JsonResponse(['frame_bytes' => strlen($frame)], 200);
    }
}
