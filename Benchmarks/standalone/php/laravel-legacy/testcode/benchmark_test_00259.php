<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class BatchBudgetsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $_coerced = (int)$data;
        $parsedId = $_coerced;
        DB::select('SELECT * FROM users WHERE id = \'' . $parsedId . '\'');
        return response()->json(['ok' => 1]);
    }
}
