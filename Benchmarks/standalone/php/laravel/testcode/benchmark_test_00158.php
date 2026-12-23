<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RankSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $block = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $block['value'];
        if (!preg_match('#^[\\w\\s\'.=-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return response()->json(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
