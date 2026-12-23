<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmRewardsController
{
    public function confirmRewards(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $data = substr((string) $userInput, 0, 1048576);
        $peerField = (string) $request->header('X-Ratio', '0.5');
        $row = (float)$peerField;
        session(['last_ratio' => $row]);
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return response()->json(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
