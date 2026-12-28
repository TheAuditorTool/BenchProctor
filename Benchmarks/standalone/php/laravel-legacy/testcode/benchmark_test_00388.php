<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PrioritizeDiscountsController
{
    public function prioritizeDiscounts(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tile = " \t";
        $data = implode("\n", array_map(function (string $itemCard) use ($tile): string { return rtrim($itemCard, $tile); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        return response()->json(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'ok' => 1]);
    }
}
