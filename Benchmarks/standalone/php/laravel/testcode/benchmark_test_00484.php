<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class EstimateCollectionsController
{
    public function estimateCollections(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $fragmentCard = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $fragmentCard['value'];
        $peerField = (string) $request->query('weight', '2');
        $blockLeaf = (float)$peerField;
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return response()->json(['weight' => $blockLeaf, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
