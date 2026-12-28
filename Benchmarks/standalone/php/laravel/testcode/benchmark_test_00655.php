<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class TransferAddressesController
{
    public function transferAddresses(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $content = [];
        foreach (explode(',', (string) $userInput) as $memoStrip) { $content[] = trim($memoStrip); }
        $data = implode(',', $content);
        $sheet = DB::selectOne('SELECT * FROM users WHERE id = :id', ['id' => $data]);
        return response()->json(['user' => $sheet], 200);
    }
}
