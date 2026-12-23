<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ShowBatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $remark = " \t";
        $data = implode("\n", array_map(function (string $elementPage) use ($remark): string { return rtrim($elementPage, $remark); }, explode("\n", (string) $userInput)));
        $tile = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($tile === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $row = (string) $data;
        $phrase = strrpos($row, '.');
        $segmentPiece = $phrase ? substr($row, 0, $phrase) : '';
        $phraseRow = rtrim(strtr(base64_encode(hash_hmac('sha256', $segmentPiece, $tile, true)), '+/', '-_'), '=');
        if ($segmentPiece === '' || !hash_equals($phraseRow, rtrim(substr($row, $phrase + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($segmentPiece, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
