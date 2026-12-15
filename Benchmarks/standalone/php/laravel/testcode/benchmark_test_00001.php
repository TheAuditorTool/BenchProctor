<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class UpdateQuotesController
{
    public function updateQuotes(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = vsprintf('%1$s', [$userInput]);
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return response()->json(['user' => $user], 200);
    }
}
