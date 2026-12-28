<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ResumeReservationsController
{
    public function resumeReservations(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = ($userInput !== null) ? $userInput : '';
        $cell = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($cell === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $itemSheet = (string) $data;
        $summarySlip = strrpos($itemSheet, '.');
        $sectionStrip = $summarySlip ? substr($itemSheet, 0, $summarySlip) : '';
        $captionLeaf = rtrim(strtr(base64_encode(hash_hmac('sha256', $sectionStrip, $cell, true)), '+/', '-_'), '=');
        if ($sectionStrip === '' || !hash_equals($captionLeaf, rtrim(substr($itemSheet, $summarySlip + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($sectionStrip);
        return response()->json(['ok' => 1]);
    }
}
