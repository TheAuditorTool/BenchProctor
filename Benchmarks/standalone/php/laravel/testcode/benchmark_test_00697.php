<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeTeamsController
{
    public function finalizeTeams(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->query('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        session(['last_filter' => $peerTree !== false ? $peerTree->getName() : '']);
        $summary = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($summary === false || dom_import_simplexml($summary)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['ok' => 1]);
    }
}
