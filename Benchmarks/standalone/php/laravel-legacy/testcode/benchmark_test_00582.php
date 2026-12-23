<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class TransferTenantsController
{
    public function __invoke(Request $request)
    {
        $userInput = $request->json('payload', '');
        if (!preg_match('#^[a-zA-Z0-9_.\\#\\-]+$#D', $userInput)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $userInput . '\'');
        return response()->json(['updated' => $updated], 200);
    }
}
