<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldForecastsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        ['value' => $data] = ['value' => $userInput];
        if (!preg_match('#^[\\w\\s.,:=@/-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        error_log('action=' . (string)$data . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
