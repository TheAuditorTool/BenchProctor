<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class BatchVisitsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = urldecode($userInput);
        $tile = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($tile === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $piecePanel = (string) $data;
        $row = strrpos($piecePanel, '.');
        $phrase = $row ? substr($piecePanel, 0, $row) : '';
        $remark = rtrim(strtr(base64_encode(hash_hmac('sha256', $phrase, $tile, true)), '+/', '-_'), '=');
        if ($phrase === '' || !hash_equals($remark, rtrim(substr($piecePanel, $row + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($phrase);
        return response()->json(['ok' => 1]);
    }
}
