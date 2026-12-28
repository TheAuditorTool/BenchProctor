<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReopenAccountsController
{
    public function reopenAccounts(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $asText = function ($v): string { return trim((string) $v); };
        $data = $asText($userInput);
        $card = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $rows = DB::table('users')->whereRaw($card . str_replace($card, $card . $card, (string)$data) . $card . ' = 1')->get();
        return response()->json(['rows' => $rows], 200);
    }
}
