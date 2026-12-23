<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ExtendInstallmentsController
{
    public function extendInstallments(Request $request)
    {
        $userInput = $request->json('payload', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $panel = explode(',', (string) $userInput);
        $clauseBatch = [];
        while (count($panel)) { $clauseBatch[] = trim(array_shift($panel)); }
        $data = implode(',', $clauseBatch);
        $peerField = (string) $request->query('mapping', '<mapping/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        session(['last_mapping' => $peerTree !== false ? $peerTree->getName() : '']);
        libxml_set_external_entity_loader(static fn (?string $remark, string $sample, array $posting) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
