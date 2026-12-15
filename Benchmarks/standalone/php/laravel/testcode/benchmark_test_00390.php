<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ConfirmPrescriptionsController
{
    public function confirmPrescriptions(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $m): string => strtoupper($m[0]), (string) $userInput);
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        $rows = DB::table('users')->whereRaw('id = \'' . $parsedId . '\'')->get();
        return response()->json(['rows' => $rows], 200);
    }
}
