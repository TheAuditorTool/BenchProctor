<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class RankDonationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $clause = new class($userInput) { public function __construct(public readonly string $payload) {} };
        $data = $clause->payload;
        $peerField = (string) $request->query('layout', '<layout/>');
        $peerTree = simplexml_load_string($peerField, 'SimpleXMLElement', LIBXML_NONET);
        if ($peerTree === false || dom_import_simplexml($peerTree)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        $detailPiece = simplexml_load_string($data, 'SimpleXMLElement', LIBXML_NONET);
        if ($detailPiece === false || dom_import_simplexml($detailPiece)->ownerDocument->doctype !== null) { return response()->json(['error' => 'document type declarations are refused'], 400); }
        return response()->json(['layout' => $peerTree !== false ? $peerTree->getName() : '', 'ok' => 1]);
    }
}
