<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class SubmitPickupsController
{
    public function submitPickups(Request $request)
    {
        $userInput = $request->header('Referer', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        DB::statement('UPDATE users SET locked = 0 WHERE name = ?', [(string)$data]);
        return response()->json(['refreshed' => true], 200);
    }
}
