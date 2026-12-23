<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PauseQuotesController
{
    public function pauseQuotes(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $sample = " \t";
        $data = implode("\n", array_map(function (string $segmentPiece) use ($sample): string { return rtrim($segmentPiece, $sample); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('expanded', 'no');
        $panel = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return response()->json(['expanded' => $panel, 'email' => $email], 200);
    }
}
