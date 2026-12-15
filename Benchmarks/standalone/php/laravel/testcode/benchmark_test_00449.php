<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $data . "']");
        return response()->json(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
