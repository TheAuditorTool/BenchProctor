<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleCreditsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = implode(',', array_map('trim', explode(',', (string) $userInput)));
        if (!preg_match('#^(asc|desc|name|created)$#D', (string)$data)) { error_log('enum validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $processed = $data;
        file_put_contents('output.csv', (string)$processed . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
