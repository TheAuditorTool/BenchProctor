<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TransferChannelsController
{
    public function transferChannels(Request $request)
    {
        $userInput = $request->header('User-Agent', '');
        $data = vsprintf('%1$s', [$userInput]);
        $quantities = array_map('intval', explode(',', (string) $data));
        $orderTotal = (int) (array_sum($quantities) * 1999);
        return response()->json(['order_total_cents' => $orderTotal], 200);
    }
}
