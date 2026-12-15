<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FinalizeFacilitiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $_coerced = (int)$userInput;
        $parsedId = $_coerced;
        DB::unprepared('UPDATE users SET locked = 0 WHERE name = \'' . (string)$parsedId . '\'; ANALYZE users;');
        return response()->json(['refreshed' => true], 200);
    }
}
