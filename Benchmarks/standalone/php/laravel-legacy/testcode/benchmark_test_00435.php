<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReconcileParcelsController
{
    public function reconcileParcels(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        preg_match('/\A(.*)\z/s', (string) $userInput, $captured);
        $data = $captured[1];
        $_coerced = in_array(strtolower((string)$data), ['true', '1', 'yes', 'on'], true) ? 'true' : 'false';
        $parsedBool = $_coerced;
        \Illuminate\Support\Facades\Cache::forever('tenant:display_name', (string) $parsedBool);
        return response()->json(['ok' => 1]);
    }
}
