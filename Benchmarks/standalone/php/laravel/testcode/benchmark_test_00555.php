<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $parts = [];
        $parts[] = (string) $userInput;
        $data = implode('', $parts);
        $column = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($column === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $topicLot = (string) $data;
        $element = strrpos($topicLot, '.');
        $cell = $element ? substr($topicLot, 0, $element) : '';
        $listing = rtrim(strtr(base64_encode(hash_hmac('sha256', $cell, $column, true)), '+/', '-_'), '=');
        if ($cell === '' || !hash_equals($listing, rtrim(substr($topicLot, $element + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$cell);
        return response()->json(['document' => $document], 200);
    }
}
