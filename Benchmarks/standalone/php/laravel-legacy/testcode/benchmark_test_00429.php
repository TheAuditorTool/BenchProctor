<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class SettlePromotionsController
{
    public function settlePromotions(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = sprintf('%s', $userInput);
        $rows = DB::table('users')->where('id', $data)->get();
        return response()->json(['rows' => $rows], 200);
    }
}
