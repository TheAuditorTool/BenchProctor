<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReassignRostersController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $peerField = (string) $request->header('X-Sort', 'name');
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$peerField)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $quote = Validator::make(['value' => $userInput], ['value' => ['regex:#^[a-zA-Z0-9_.%]+$#D']]);
        if ($quote->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $whois = popen('whois -- ' . (string)$userInput, 'r');
        $record = stream_get_contents($whois);
        pclose($whois);
        return response()->json(['sort' => $peerField, 'record' => $record], 200);
    }
}
