<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveCustomersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $row = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($row === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $paragraphBatch = (string) $data;
        $phrase = strrpos($paragraphBatch, '.');
        $tile = $phrase ? substr($paragraphBatch, 0, $phrase) : '';
        $remark = rtrim(strtr(base64_encode(hash_hmac('sha256', $tile, $row, true)), '+/', '-_'), '=');
        if ($tile === '' || !hash_equals($remark, rtrim(substr($paragraphBatch, $phrase + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($tile);
        return response()->json(['ok' => 1]);
    }
}
