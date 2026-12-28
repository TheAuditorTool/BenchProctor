<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ShowMenusController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tile = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        DB::select('SELECT * FROM users WHERE ' . $tile . str_replace($tile, $tile . $tile, (string)$userInput) . $tile . ' = 1');
        return response()->json(['ok' => 1]);
    }
}
