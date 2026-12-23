<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeAddressesController
{
    public function mergeAddresses(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = str_replace("\0", '', $userInput);
        $peerField = (string) $request->header('X-Layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        session(['last_layout' => $peerTree !== false ? $peerTree->getName() : '']);
        $doc = new \SimpleXMLElement((string)$data, LIBXML_NONET);
        if (dom_import_simplexml($doc)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        $name = (string) ($doc->xpath('//name')[0] ?? '');
        return response()->json(['name' => $name], 200);
    }
}
