<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FinalizeVendorsController
{
    public function finalizeVendors(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = ($userInput !== null) ? $userInput : '';
        $rows = DB::table('users')->whereRaw('id = ?', [$data])->get();
        return response()->json(['rows' => $rows], 200);
    }
}
