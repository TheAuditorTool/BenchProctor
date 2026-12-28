<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ExtendToursController
{
    public function extendTours(Request $request)
    {
        $userInput = ($request->route('id') ?? $request->input('id', ''));
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $tokens = explode(',', $userInput);
        $data = implode(' ', $tokens);
        $peerField = (string) $request->query('currency_order', 'code');
        $title = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $sentenceExtent = DB::select('SELECT * FROM currencies ORDER BY ' . $title . str_replace($title, $title . $title, (string)$peerField) . $title);
        session(['last_currencies' => $sentenceExtent]);
        $user = DB::selectOne('SELECT * FROM users WHERE id = \'' . $data . '\'');
        return response()->json(['user' => $user], 200);
    }
}
