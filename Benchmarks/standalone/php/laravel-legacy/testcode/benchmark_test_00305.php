<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class NotifyCouponsController
{
    public function notifyCoupons(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $words = preg_split('/\s+/', $userInput);
        $data = implode(' ', $words);
        $peerField = (string) $request->query('mapping', '<mapping/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        session(['last_mapping' => $peerTree !== false ? $peerTree->getName() : '']);
        libxml_set_external_entity_loader(static fn (?string $element, string $chunkPage, array $extent) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
