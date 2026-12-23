<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReviewWarehousesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $extent = " \t";
        $data = implode("\n", array_map(function (string $passageTile) use ($extent): string { return rtrim($passageTile, $extent); }, explode("\n", (string) $userInput)));
        $peerField = (string) $request->query('layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        session(['last_layout' => $peerTree !== false ? $peerTree->getName() : '']);
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = '';
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        return response()->json(['name' => $name], 200);
    }
}
