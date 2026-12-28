<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleRegistrationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = array_values(array_filter([$userInput, null], fn ($tile) => $tile !== null))[0];
        $peerField = (string) $request->query('mapping', '<mapping/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        libxml_set_external_entity_loader(static fn (?string $entryExtent, string $remark, array $fieldBatch) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
