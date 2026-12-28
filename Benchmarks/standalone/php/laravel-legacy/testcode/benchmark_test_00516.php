<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeRefundsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $textField = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($textField) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $phraseBlock = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($phraseBlock === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $draftLine = (string) $data;
        $fieldBatch = strrpos($draftLine, '.');
        $itemLine = $fieldBatch ? substr($draftLine, 0, $fieldBatch) : '';
        $cardExtent = rtrim(strtr(base64_encode(hash_hmac('sha256', $itemLine, $phraseBlock, true)), '+/', '-_'), '=');
        if ($itemLine === '' || !hash_equals($cardExtent, rtrim(substr($draftLine, $fieldBatch + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($itemLine);
        return response()->json(['ok' => 1]);
    }
}
