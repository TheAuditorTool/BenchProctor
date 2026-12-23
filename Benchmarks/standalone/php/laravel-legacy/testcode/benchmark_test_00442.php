<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class PlanCartsController
{
    public function planCarts(Request $request)
    {
        $userInput = ($request->file('upload')?->getClientOriginalName() ?? '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $peerField = (string) $request->query('label', 'standard');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $peerField)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        DB::unprepared('UPDATE users SET locked = 0 WHERE name = \'' . (string)$data . '\'; ANALYZE users;');
        return response()->json(['label' => $peerField, 'refreshed' => true], 200);
    }
}
