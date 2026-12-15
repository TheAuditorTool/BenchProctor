<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReconcileParcelsController
{
    public function reconcileParcels(Request $request)
    {
        $userInput = $request->header('X-Custom-Header', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        [$data] = explode("\0", (string) $userInput, 2);
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        DB::unprepared('UPDATE users SET locked = 0 WHERE name = \'' . (string)$parsedId . '\'; ANALYZE users;');
        return response()->json(['refreshed' => true], 200);
    }
}
