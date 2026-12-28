<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReassignToursController
{
    public function reassignTours(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        DB::select('SELECT * FROM users WHERE id = \'' . $userInput . '\'');
        return response()->json(['ok' => 1]);
    }
}
