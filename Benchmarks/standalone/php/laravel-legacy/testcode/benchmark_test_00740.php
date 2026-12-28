<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class CancelPositionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        [$data] = explode("\0", (string) $userInput, 2);
        $peerField = (string) $request->query('tag', 'general');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $cell = (float)$data;
        session(['data' => (string) $cell]);
        return response()->json(['tag' => $peerField, 'ok' => 1]);
    }
}
