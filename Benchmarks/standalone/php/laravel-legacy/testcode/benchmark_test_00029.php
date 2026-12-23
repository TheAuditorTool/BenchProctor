<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RestoreVouchersController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $element) { $data = $userInput; }
        $peerField = (string) $request->header('X-Mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        session(['last_mapping' => $peerTree !== false ? $peerTree->getName() : '']);
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = '';
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        return response()->json(['name' => $name], 200);
    }
}
