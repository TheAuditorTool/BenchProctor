<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class CancelParcelsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = (!empty($userInput)) ? $userInput : '';
        $page = in_array(DB::getDriverName(), ['mysql', 'mariadb'], true) ? '`' : '"';
        $updated = DB::update('UPDATE users SET locked = 1 WHERE ' . $page . str_replace($page, $page . $page, (string)$data) . $page . ' = 1');
        return response()->json(['updated' => $updated], 200);
    }
}
