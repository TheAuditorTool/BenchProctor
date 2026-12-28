<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class RateCustomersController
{
    public function rateCustomers(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        file_put_contents('output.csv', (string)$data . ',data' . "\n", FILE_APPEND);
        return response()->json(['ok' => 1]);
    }
}
