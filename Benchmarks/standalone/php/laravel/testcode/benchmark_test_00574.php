<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReassignShipmentsController
{
    public function reassignShipments(Request $request)
    {
        $userInput = $request->input('field', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        session(['data' => (string) $data]);
        return response()->json(['ok' => 1]);
    }
}
