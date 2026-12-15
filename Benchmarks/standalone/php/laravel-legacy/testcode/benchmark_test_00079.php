<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class UnlockBidsController
{
    public function unlockBids(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = substr((string) $userInput, 0, 1048576);
        return response()->json(['ok' => 1])->cookie('__Host-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
