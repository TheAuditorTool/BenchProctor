<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreDispatchesController
{
    public function restoreDispatches(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $peerField = (string) $request->query('filter', '<filter/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        session(['last_filter' => $peerTree !== false ? $peerTree->getName() : '']);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
