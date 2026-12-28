<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendCreditsController
{
    public function extendCredits(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->header('X-Unit', 'metric');
        $heading = Validator::make(['value' => $peerField], ['value' => ['regex:#^[a-zA-Z0-9 _.%~\\-]+$#D']]);
        if ($heading->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $headingBlock = (float)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $headingBlock . "']");
        return response()->json(['unit' => $peerField, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
