<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UpdateBookingsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->getContent();
        $data = base64_decode($userInput);
        \Illuminate\Support\Facades\Session::flash('verified_notice', (string) $data);
        return response()->json(['ok' => 1]);
    }
}
