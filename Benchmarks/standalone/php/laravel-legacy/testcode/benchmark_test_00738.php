<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ExtendListingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $sheet = [];
        foreach (explode(',', (string) $userInput) as $rowGroup) { $sheet[] = trim($rowGroup); }
        $data = implode(',', $sheet);
        $peerField = (string) $request->query('filter', '<filter/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        $topic = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($topic === false || dom_import_simplexml($topic)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['filter' => $peerTree !== false ? $peerTree->getName() : '', 'ok' => 1]);
    }
}
