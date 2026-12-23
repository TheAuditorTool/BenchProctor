<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ResumeBalancesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = "{$userInput}";
        $phrase = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($phrase === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $blockGroup = (string) $data;
        $remark = strrpos($blockGroup, '.');
        $row = $remark ? substr($blockGroup, 0, $remark) : '';
        $tile = rtrim(strtr(base64_encode(hash_hmac('sha256', $row, $phrase, true)), '+/', '-_'), '=');
        if ($row === '' || !hash_equals($tile, rtrim(substr($blockGroup, $remark + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($row, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
