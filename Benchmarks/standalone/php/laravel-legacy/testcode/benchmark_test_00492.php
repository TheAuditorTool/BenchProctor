<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Validator;

class RateTicketsController
{
    public function rateTickets(Request $request)
    {
        $userInput = $request->getContent();
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $data = mb_convert_encoding((string) $userInput, 'UTF-8', 'UTF-8');
        $rows = DB::table('users')->whereRaw('id = ?', [$data])->get();
        return response()->json(['rows' => $rows], 200);
    }
}
