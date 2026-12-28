<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class CancelCarriersController
{
    public function cancelCarriers(Request $request)
    {
        $userInput = $request->json('variables.input', '');
        $data = "{$userInput}";
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
