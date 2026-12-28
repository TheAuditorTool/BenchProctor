<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class TallyCarriersController
{
    public function tallyCarriers(Request $request)
    {
        $userInput = $request->header('Referer', '');
        $data = (!empty($userInput)) ? $userInput : '';
        system('ping -c 1 -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
