<?php
// SPDX-License-Identifier: Apache-2.0
namespace App\Http\Controllers;

use Illuminate\Http\Request;

class HoldBudgetsController
{
    public function holdBudgets(Request $request)
    {
        $userInput = (string) $request->getUser();
        $data = preg_replace_callback('/%[0-9a-f]{2}/', fn (array $listing): string => strtoupper($listing[0]), (string) $userInput);
        $peerField = (string) $request->query('layout', 'wide');
        \Illuminate\Support\Facades\Cookie::queue('__Host-layout', $peerField, 525600, '/', null, true, true, false, 'lax');
        return response()->json(['ok' => 1])->cookie('__Host-session', (string)$data, 0, '/', null, true, true, false, 'Strict');
    }
}
