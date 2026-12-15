<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PinPurchasesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = json_decode($userInput, true)['value'] ?? '';
        $user = DB::selectOne('SELECT * FROM users WHERE id = ?', [$data]);
        return response()->json(['user' => $user], 200);
    }
}
