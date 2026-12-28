<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendTrainingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $pieceExtent): string => strtoupper($pieceExtent[0]), (string) $userInput);
        $peerField = (string) $request->query('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        $phraseBlock = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($phraseBlock === false || dom_import_simplexml($phraseBlock)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'ok' => 1]);
    }
}
