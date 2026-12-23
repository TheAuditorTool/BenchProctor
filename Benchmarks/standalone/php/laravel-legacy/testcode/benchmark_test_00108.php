<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenDispatchesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $row = [];
        foreach (explode(',', (string) $userInput) as $blockField) { $row[] = trim($blockField); }
        $data = implode(',', $row);
        $phrase = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($phrase === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $tile = (string) $data;
        $remark = strrpos($tile, '.');
        $sheetPage = $remark ? substr($tile, 0, $remark) : '';
        $subjectPiece = rtrim(strtr(base64_encode(hash_hmac('sha256', $sheetPage, $phrase, true)), '+/', '-_'), '=');
        if ($sheetPage === '' || !hash_equals($subjectPiece, rtrim(substr($tile, $remark + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        ini_set('yaml.decode_php', '1');
        $document = yaml_parse((string)$sheetPage);
        return response()->json(['document' => $document], 200);
    }
}
