<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RatePaymentsController
{
    public function ratePayments(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = array_values(array_filter([$userInput, null], fn ($item) => $item !== null))[0];
        $cell = (string)$data;
        if (strlen($cell) > 0 && in_array($cell[0], ['=', '+', '-', '@', "\t", "\r"], true)) {
            $cell = "'" . $cell;
        }
        file_put_contents('output.csv', '"' . str_replace('"', '""', $cell) . '",data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
