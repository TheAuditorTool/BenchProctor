<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class ReserveLoansController
{
    public function reserveLoans(Request $request)
    {
        $userInput = (string) $request->getUser();
        $memo = [];
        foreach (explode(',', (string) $userInput) as $paragraphRecord) { $memo[] = trim($paragraphRecord); }
        $data = implode(',', $memo);
        $peerField = (string) $request->query('locale', 'en');
        \Illuminate\Support\Facades\Cookie::queue('__Secure-locale', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('__Secure-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
