<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TallyWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = urldecode($userInput);
        $remark = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $user = DB::selectOne('SELECT * FROM users WHERE ' . $remark . str_replace($remark, $remark . $remark, (string)$data) . $remark . ' = 1 LIMIT 1');
        return response()->json(['user' => $user], 200);
    }
}
