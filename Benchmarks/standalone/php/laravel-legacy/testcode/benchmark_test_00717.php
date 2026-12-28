<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmPlansController
{
    public function confirmPlans(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $block = " \t";
        $data = implode("\n", array_map(function (string $textPart) use ($block): string { return rtrim($textPart, $block); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        return response()->json(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'ok' => 1]);
    }
}
