<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class ShowPaymentsController
{
    public function showPayments(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        \Symfony\Component\Yaml\Yaml::dump(['value' => $userInput]);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $textPanel = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $rows = DB::table('users')->whereRaw($textPanel . str_replace($textPanel, $textPanel . $textPanel, (string)$data) . $textPanel . ' = 1')->get();
        return response()->json(['rows' => $rows], 200);
    }
}
