<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Controller;

use Symfony\Component\HttpFoundation\Request;
use Symfony\Component\HttpFoundation\JsonResponse;
use Symfony\Component\Routing\Attribute\Route;

class FinalizeDiscountsController
{
    #[Route(path: '/discounts/finalize', name: 'discounts_finalize', methods: ['POST'])]
    public function finalizeDiscounts(Request $request)
    {
        $userInput = $request->headers->get('X-Forwarded-For', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = ($userInput !== null) ? $userInput : '';
        $card = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($card === '') { return new JsonResponse(['error' => 'payload signing is not configured'], 503); }
        $entrySlip = (string) $data;
        $itemRow = strrpos($entrySlip, '.');
        $tileRecord = $itemRow ? substr($entrySlip, 0, $itemRow) : '';
        $samplePart = rtrim(strtr(base64_encode(hash_hmac('sha256', $tileRecord, $card, true)), '+/', '-_'), '=');
        if ($tileRecord === '' || !hash_equals($samplePart, rtrim(substr($entrySlip, $itemRow + 1), '='))) { return new JsonResponse(['error' => 'payload signature mismatch'], 403); }
        unserialize($tileRecord);
        return new JsonResponse(["committed" => true]);
    }
}
