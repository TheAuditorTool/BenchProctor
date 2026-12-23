<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class ReserveWarrantiesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->query('id', '');
        \Symfony\Component\Validator\Validation::createValidator()->validate($userInput, []);
        $data = ($userInput !== null) ? $userInput : '';
        $segment = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $rows = DB::table('users')->whereRaw($segment . str_replace($segment, $segment . $segment, (string)$data) . $segment . ' = 1')->get();
        return response()->json(['rows' => $rows], 200);
    }
}
