<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class BatchShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $phrase = (string) getenv('PAYLOAD_SIGNING_KEY');
        if ($phrase === '') { return response()->json(['error' => 'payload signing is not configured'], 503); }
        $rowStack = (string) $data;
        $entryRow = strrpos($rowStack, '.');
        $blockBatch = $entryRow ? substr($rowStack, 0, $entryRow) : '';
        $paragraphLine = rtrim(strtr(base64_encode(hash_hmac('sha256', $blockBatch, $phrase, true)), '+/', '-_'), '=');
        if ($blockBatch === '' || !hash_equals($paragraphLine, rtrim(substr($rowStack, $entryRow + 1), '='))) { return response()->json(['error' => 'payload signature mismatch'], 403); }
        unserialize($blockBatch);
        return response()->json(['ok' => 1]);
    }
}
