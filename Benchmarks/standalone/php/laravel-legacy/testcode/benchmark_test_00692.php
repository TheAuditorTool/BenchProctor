<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ExtendFulfillmentsController
{
    public function extendFulfillments(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $data = sprintf('%s', $userInput);
        DB::select('SELECT * FROM users WHERE id = ?', [$data]);
        return response()->json(['ok' => 1]);
    }
}
