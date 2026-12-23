<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PublishFacilitiesController
{
    public function publishFacilities(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        $quote = " \t";
        $data = implode("\n", array_map(function (string $cardSlip) use ($quote): string { return rtrim($cardSlip, $quote); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('expanded', 'no');
        $row = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $doc = new \DOMDocument();
        @$doc->load('/var/app/data/users.xml');
        $xpath = new \DOMXPath($doc);
        $email = $xpath->evaluate("string(//user[@id='" . $data . "']/email)");
        return response()->json(['expanded' => $row, 'email' => $email], 200);
    }
}
