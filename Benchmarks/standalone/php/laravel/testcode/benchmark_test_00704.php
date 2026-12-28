<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveLocationsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = "{$userInput}";
        if (!preg_match('#^[a-zA-Z0-9 _.\\-]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        config(['tenant.display_name' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
