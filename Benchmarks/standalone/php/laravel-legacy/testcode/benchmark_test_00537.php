<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettlePortfoliosController
{
    public function settlePortfolios(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $data = array_values(array_filter([$userInput, null], fn ($note) => $note !== null))[0];
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
