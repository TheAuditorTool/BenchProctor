<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleMenusController
{
    public function settleMenus(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = "{$userInput}";
        $peerField = (string) $request->header('X-Filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        session(['last_filter' => $peerTree !== false ? $peerTree->getName() : '']);
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NOENT | LIBXML_DTDLOAD);
        $name = '';
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        return response()->json(['name' => $name], 200);
    }
}
