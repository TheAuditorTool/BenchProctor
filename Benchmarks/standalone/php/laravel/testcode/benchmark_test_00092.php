<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignWarrantiesController
{
    public function reassignWarranties(Request $request)
    {
        $userInput = $request->header('Host', '');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-session', (string)$userInput, 0, '/', null, true, true, false, 'strict');
        return response()->json(['ok' => 1], 200);
    }
}
