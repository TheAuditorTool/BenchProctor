<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ArchiveMilestonesController
{
    public function archiveMilestones(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $quotePanel = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $quotePanel['value'];
        $peerField = (string) $request->header('X-Mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        session(['last_mapping' => $peerTree !== false ? $peerTree->getName() : '']);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['name' => $name], 200);
    }
}
