<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class SettleWarehousesController
{
    public function settleWarehouses(Request $request)
    {
        $userInput = (string) $request->getUser();
        setcookie('session', (string)$userInput, ['expires' => 0, 'path' => '/', 'secure' => false, 'httponly' => true, 'samesite' => 'Strict']);
        return response()->json(['ok' => 1], 200);
    }
}
