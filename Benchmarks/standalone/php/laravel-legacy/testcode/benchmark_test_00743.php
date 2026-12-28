<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RatePrescriptionsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = vsprintf('%1$s', [$userInput]);
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return response()->json(['user' => $user], 200);
    }
}
