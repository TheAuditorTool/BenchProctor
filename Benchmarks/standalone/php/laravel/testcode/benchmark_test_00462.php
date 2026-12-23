<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListPackagesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $clause = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $clause['value'];
        $peerField = (string) $request->header('X-Filter', '<filter/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
