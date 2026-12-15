<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveRentalsController
{
    public function reserveRentals(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $xml = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($xml === false || dom_import_simplexml($xml)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['ok' => 1]);
    }
}
