<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $segment = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $segment['value'];
        $peerField = (string) $request->query('weight', '2');
        $passageSlip = (float)$peerField;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return response()->json(['weight' => $passageSlip, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
