<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PinWarehousesController
{
    public function pinWarehouses(Request $request)
    {
        $userInput = $request->header('X-Forwarded-For', '');
        $quote = preg_split('/\s+/', $userInput);
        $data = implode(' ', $quote);
        if (!preg_match('#^[[:print:]]+$#D', $data)) { error_log('input validation failed'); return response()->json(['error'=>'invalid'], 400); }
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
