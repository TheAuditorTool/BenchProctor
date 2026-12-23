<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SummarizeParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Authorization', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        $slot = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($slot === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $memoPage = (string) $data;
        $cell = strrpos($memoPage, '.');
        $listing = $cell ? substr($memoPage, 0, $cell) : '';
        $column = rtrim(strtr(base64_encode(hash_hmac('sha256', $listing, $slot, true)), '+/', '-_'), '=');
        if ($listing === '' || !hash_equals($column, rtrim(substr($memoPage, $cell + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($listing);
        return response()->json(['ok' => 1]);
    }
}
