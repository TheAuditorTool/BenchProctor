<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;

class FinalizeForecastsController
{
    public function finalizeForecasts(Request $request)
    {
        $userInput = $request->json('payload', '');
        $updated = DB::update('UPDATE users SET locked = 1 WHERE id = \'' . $userInput . '\'');
        return response()->json(['updated' => $updated], 200);
    }
}
