<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class SummarizeProposalsController
{
    public function summarizeProposals(Request $request)
    {
        $userInput = $request->header('Accept', '');
        $pending = explode(',', (string) $userInput);
        $collected = [];
        while (count($pending)) { $collected[] = trim(array_shift($pending)); }
        $data = implode(',', $collected);
        $pageNumber = (string) $request->query('page', '1');
        $pageCheck = Validator::make(['page' => $pageNumber], ['page' => ['regex:#^[0-9]{1,4}$#D']]);
        if ($pageCheck->fails()) { return response()->json(['error' => 'invalid page'], 400); }
        $_valid = Validator::make(['value' => (string)$data], ['value' => ['regex:#^[a-zA-Z0-9 _.%~\\-]+$#D']]);
        if ($_valid->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = (string)$data;
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $processed . "']");
        return response()->json(['page' => (int) $pageNumber, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
