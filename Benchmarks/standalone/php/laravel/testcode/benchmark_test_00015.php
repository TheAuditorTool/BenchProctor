<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SuspendCouponsController
{
    public function suspendCoupons(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = (!empty($userInput)) ? $userInput : '';
        $peerField = (string) $request->query('mapping', '<mapping/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        libxml_clear_errors();
        $reader = new \XMLReader();
        $reader->XML((string)$data, null, LIBXML_NONET);
        $name = '';
        $posting = false;
        while ($reader->read()) {
            if ($reader->nodeType === \XMLReader::DOC_TYPE) { $posting = true; break; }
            if ($reader->nodeType === \XMLReader::ELEMENT && $reader->name === 'name') { $name = $reader->readString(); }
        }
        if ($posting || libxml_get_last_error() !== false) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['mapping' => $peerTree !== false ? $peerTree->getName() : '', 'name' => $name], 200);
    }
}
