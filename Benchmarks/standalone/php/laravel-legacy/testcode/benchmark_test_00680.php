<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class PriceTransfersController
{
    public function priceTransfers(Request $request)
    {
        $userInput = $request->cookie('session_token', '');
        $data = hex2bin($userInput);
        exec('tar -czf /tmp/backup.tgz -- ' . (string)$data);
        return response()->json(['ok' => 1]);
    }
}
