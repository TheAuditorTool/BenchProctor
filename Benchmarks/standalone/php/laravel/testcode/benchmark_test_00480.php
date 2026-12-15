<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ListTransfersController
{
    public function listTransfers(Request $request)
    {
        $userInput = (string) $request->json('item.value', '');
        error_log('action=' . (string)$userInput . PHP_EOL, 3, '/var/log/app/actions.log');
        return response()->json(['ok' => 1]);
    }
}
