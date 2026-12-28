<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleLoansController
{
    public function settleLoans(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $cell = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $cell['value'];
        $headingColumn = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($headingColumn === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $sentence = (string) $data;
        $notice = strrpos($sentence, '.');
        $chunkPanel = $notice ? substr($sentence, 0, $notice) : '';
        $clauseBlock = rtrim(strtr(base64_encode(hash_hmac('sha256', $chunkPanel, $headingColumn, true)), '+/', '-_'), '=');
        if ($chunkPanel === '' || !hash_equals($clauseBlock, rtrim(substr($sentence, $notice + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($chunkPanel, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
