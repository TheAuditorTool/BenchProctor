<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class NotifyCouponsController
{
    public function __invoke(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query('currency_order', 'code');
        $block = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $paragraphCard = DB::select('SELECT * FROM currencies ORDER BY ' . $block . str_replace($block, $block . $block, (string)$peerField) . $block);
        session(['last_currencies' => $paragraphCard]);
        $partEntry = (int)$data;
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $partEntry . '\'');
        return response()->json(['user' => $user], 200);
    }
}
