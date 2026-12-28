<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ConfirmForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $excerpt = substr(ltrim((string) $userInput), 0, 1) === '{' ? 'json' : 'text';
        switch ($excerpt) {
            case 'json': $data = trim((string) $userInput); break;
            default: $data = (string) $userInput; break;
        }
        $peerField = (string) $request->header('X-Mapping', '<mapping/>');
        libxml_set_external_entity_loader(static fn (?string $peerPublicId, string $peerSystemId, array $peerContext) => null);
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NOENT | LIBXML_DTDLOAD);
        libxml_set_external_entity_loader(null);
        session(['last_mapping' => $peerTree !== false ? $peerTree->getName() : '']);
        libxml_set_external_entity_loader(static fn (?string $snapshotField, string $sentenceExtent, array $clauseField) => null);
        $doc = new \DOMDocument();
        $doc->loadXML((string)$data);
        $doc->xinclude();
        return response()->json(['name' => $doc->getElementsByTagName('name')->item(0)?->textContent], 200);
    }
}
