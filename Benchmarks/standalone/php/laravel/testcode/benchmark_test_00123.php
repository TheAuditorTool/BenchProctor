<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class AssignShiftsController
{
    public function __invoke(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        \Illuminate\Support\Facades\Validator::make(['value' => $userInput], ['value' => ['nullable']])->passes();
        $sheet = array_merge(['value' => '', 'mode' => 'plain'], ['value' => $userInput]);
        $data = $sheet['value'];
        $sectionPiece = (float)$data;
        \Illuminate\Support\Facades\Session::flash('last_note', (string) $sectionPiece);
        return response()->json(['ok' => 1]);
    }
}
