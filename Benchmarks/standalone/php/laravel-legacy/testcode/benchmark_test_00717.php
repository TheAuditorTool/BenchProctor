<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class FinalizeReceiptsController
{
    public function finalizeReceipts(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
