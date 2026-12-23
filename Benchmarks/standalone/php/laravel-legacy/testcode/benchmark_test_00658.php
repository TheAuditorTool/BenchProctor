<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class PauseAgreementsController
{
    public function pauseAgreements(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = (!empty($userInput)) ? $userInput : '';
        $remark = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($remark === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $summaryUnit = (string) $data;
        $row = strrpos($summaryUnit, '.');
        $phrase = $row ? substr($summaryUnit, 0, $row) : '';
        $tile = rtrim(strtr(base64_encode(hash_hmac('sha256', $phrase, $remark, true)), '+/', '-_'), '=');
        if ($phrase === '' || !hash_equals($tile, rtrim(substr($summaryUnit, $row + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$phrase);
        return response()->json(['document' => $document], 200);
    }
}
