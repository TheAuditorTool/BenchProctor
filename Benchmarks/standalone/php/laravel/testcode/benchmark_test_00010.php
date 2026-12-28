<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CreateVehiclesController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $userInput)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        \Illuminate\Support\Facades\Session::put(['data' => (string) $userInput, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
