<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListBranchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $tile = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $tile['value'];
        $recordUnit = (float)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $recordUnit . "']");
        return response()->json(['matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
