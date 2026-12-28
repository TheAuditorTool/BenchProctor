<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferPayoutsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        $peerField = (string) $request->query('order', 'asc');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $cell = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $nodes = $xpath->query("//user[@id='" . $cell . "']");
        return response()->json(['order' => $peerField, 'matches' => $nodes === false ? 0 : $nodes->length], 200);
    }
}
