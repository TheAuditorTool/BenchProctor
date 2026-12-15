<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TrackDispatchesController
{
    public function trackDispatches(Request $request)
    {
        $userInput = $request->header('X-Forwarded-Host', '');
        $data = substr((string) $userInput, 0, 1048576);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
