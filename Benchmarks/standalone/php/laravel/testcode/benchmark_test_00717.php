<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class EstimateCreditsController
{
    public function estimateCredits(Request $request)
    {
        $userInput = $request->getContent();
        $data = vsprintf('%1$s', [$userInput]);
        $peerField = (string) $request->header('X-Weight', '2');
        $block = (float)$peerField;
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return response()->json(['weight' => $block, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
