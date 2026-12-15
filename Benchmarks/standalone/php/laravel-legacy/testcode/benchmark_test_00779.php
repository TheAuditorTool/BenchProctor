<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class RateExpensesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('Origin', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $archived = DB::update('UPDATE documents SET owner = ? WHERE id = ?', ['archive', (int)$userInput]);
        return response()->json(['archived' => $archived], 200);
    }
}
