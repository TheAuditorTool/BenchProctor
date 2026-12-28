<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class DetailCampaignsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $excerpt = explode(',', (string) $userInput);
        $entryPanel = [];
        while (count($excerpt)) { $entryPanel[] = trim(array_shift($excerpt)); }
        $data = implode(',', $entryPanel);
        $cellRecord = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($cellRecord === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $partBlock = (string) $data;
        $fieldLot = strrpos($partBlock, '.');
        $fragmentLeaf = $fieldLot ? substr($partBlock, 0, $fieldLot) : '';
        $segmentPiece = rtrim(strtr(base64_encode(hash_hmac('sha256', $fragmentLeaf, $cellRecord, true)), '+/', '-_'), '=');
        if ($fragmentLeaf === '' || !hash_equals($segmentPiece, rtrim(substr($partBlock, $fieldLot + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        (new \Symfony\Component\Yaml\Parser())->parse($fragmentLeaf, \Symfony\Component\Yaml\Yaml::PARSE_OBJECT | \Symfony\Component\Yaml\Yaml::PARSE_OBJECT_FOR_MAP);
        return response()->json(['ok' => 1]);
    }
}
