<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReassignShiftsController
{
    public function reassignShifts(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = urldecode($userInput);
        DB::table('users')->where('name', (string)$data)->update(['locked' => 0]);
        return response()->json(['refreshed' => true], 200);
    }
}
