<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class MergeShipmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = strtr('{0}', ['{0}' => (string)$userInput]);
        $peerField = (string) $request->header('X-Verbose', 'no');
        $memo = in_array(strtolower((string)$peerField), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        session(['last_verbose' => $memo]);
        $phraseRow = Validator::make(['value' => $data], ['value' => ['regex:#^[a-zA-Z0-9 _.\\-]+$#D']]);
        if ($phraseRow->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
