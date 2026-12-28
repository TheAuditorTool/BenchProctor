<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinInstallmentsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        \Illuminate\Support\Facades\Session::put(['data' => (string) $userInput, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
