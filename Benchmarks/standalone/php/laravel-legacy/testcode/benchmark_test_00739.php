<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $passage = preg_split('/\s+/', $userInput);
        $data = implode(' ', $passage);
        $summarySheet = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($summarySheet === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $memoPiece = (string) $data;
        $postingLot = strrpos($memoPiece, '.');
        $blockGroup = $postingLot ? substr($memoPiece, 0, $postingLot) : '';
        $slotUnit = rtrim(strtr(base64_encode(hash_hmac('sha256', $blockGroup, $summarySheet, true)), '+/', '-_'), '=');
        if ($blockGroup === '' || !hash_equals($slotUnit, rtrim(substr($memoPiece, $postingLot + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($blockGroup, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
