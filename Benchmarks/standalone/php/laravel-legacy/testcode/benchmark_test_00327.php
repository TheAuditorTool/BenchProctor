<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $paragraph) { $data = $userInput; }
        $peerField = (string) $request->header('X-Region', 'north');
        if (!preg_match('#^[a-zA-Z0-9 _.\\#~\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['last_region' => $peerField]);
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        file_put_contents('/var/uploads/' . $data, 'data');
        return response()->json(['ok' => 1]);
    }
}
