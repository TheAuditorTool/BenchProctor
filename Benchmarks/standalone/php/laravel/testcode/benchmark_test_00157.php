<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ScheduleAllocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        $data = (!empty($userInput)) ? $userInput : '';
        $slot = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($slot === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $tileExtent = (string) $data;
        $fieldRecord = strrpos($tileExtent, '.');
        $paragraphSheet = $fieldRecord ? substr($tileExtent, 0, $fieldRecord) : '';
        $summaryPiece = rtrim(strtr(base64_encode(hash_hmac('sha256', $paragraphSheet, $slot, true)), '+/', '-_'), '=');
        if ($paragraphSheet === '' || !hash_equals($summaryPiece, rtrim(substr($tileExtent, $fieldRecord + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$paragraphSheet);
        return response()->json(['document' => $document], 200);
    }
}
