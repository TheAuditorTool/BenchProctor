<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SubmitSuppliersController
{
    public function submitSuppliers(Request $request)
    {
        $userInput = $request->input('multipart_field', '');
        $sessionCookie = cookie('session', (string)$userInput, 0, '/', null, false, true, false, 'strict');
        return response()->json(['ok' => 1])->withCookie($sessionCookie);
    }
}
