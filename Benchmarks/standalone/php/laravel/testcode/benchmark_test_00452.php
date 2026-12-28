<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleCreditsController
{
    public function scheduleCredits(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = sprintf('%s', $userInput);
        $cardField = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($cardField === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $outlineExtent = (string) $data;
        $elementField = strrpos($outlineExtent, '.');
        $captionBatch = $elementField ? substr($outlineExtent, 0, $elementField) : '';
        $extentRow = rtrim(strtr(base64_encode(hash_hmac('sha256', $captionBatch, $cardField, true)), '+/', '-_'), '=');
        if ($captionBatch === '' || !hash_equals($extentRow, rtrim(substr($outlineExtent, $elementField + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($captionBatch);
        return response()->json(['ok' => 1]);
    }
}
