<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceVisitsController
{
    public function priceVisits(Request $request)
    {
        $userInput = $request->input('field', '');
        try { $data = json_decode($userInput, true, 512, JSON_THROW_ON_ERROR)['value'] ?? $userInput; }
        catch (\JsonException $e) { $data = $userInput; }
        $rowColumn = (float)$data;
        \Illuminate\Support\Facades\Session::put(['data' => (string) $rowColumn, 'data_updated_at' => time()]);
        return response()->json(['ok' => 1]);
    }
}
