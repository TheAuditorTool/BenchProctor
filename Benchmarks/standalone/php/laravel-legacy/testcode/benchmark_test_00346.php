<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignPickupsController
{
    public function reassignPickups(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = "{$userInput}";
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
