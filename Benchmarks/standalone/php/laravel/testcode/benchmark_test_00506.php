<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveSubscriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $paragraph = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $paragraph['value'];
        $peerField = (string) $request->header('X-Expanded', 'no');
        $slotPart = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_expanded' => $slotPart]);
        if (!preg_match('#^[a-zA-Z0-9 _.%~\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}
