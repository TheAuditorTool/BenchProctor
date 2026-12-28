<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class ReopenAllocationsController
{
    public function reopenAllocations(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $note = Validator::make(['value' => $userInput], ['value' => ['regex:#^[a-zA-Z0-9 _.%\\-]+$#D']]);
        if ($note->fails()) { error_log('schema validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $stderr = fopen('php://stderr', 'w');
        fwrite($stderr, 'action=' . (string)$userInput . PHP_EOL);
        fclose($stderr);
        return response()->json(['ok' => 1]);
    }
}
