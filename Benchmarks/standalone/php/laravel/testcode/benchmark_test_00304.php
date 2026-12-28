<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ClosePlansController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = str_replace("\0", '', $userInput);
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::flash('last_note', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
