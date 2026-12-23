<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyCategoriesController
{
    public function notifyCategories(Request $request)
    {
        $userInput = $request->header('Origin', '');
        $tile = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $tile['value'];
        $peerField = (string) $request->header('X-Expanded', 'no');
        $sectionSlip = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_expanded' => $sectionSlip]);
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return response()->json(['email' => $email], 200);
    }
}
