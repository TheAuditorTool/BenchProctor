<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ReserveSuppliersController
{
    public function reserveSuppliers(Request $request)
    {
        $userInput = (string) $request->getUser();
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $user = DB::selectOne('SELECT * FROM users WHERE id = ?', [$userInput]);
        return response()->json(['user' => $user], 200);
    }
}
